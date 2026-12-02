package TaskManagement.service;

import java.util.Locale;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import TaskManagement.dto.AuthResponse;
import TaskManagement.dto.LoginRequest;
import TaskManagement.dto.RegisterRequest;
import TaskManagement.dto.UserResponse;
import TaskManagement.entity.User;
import TaskManagement.exception.EmailAlreadyExistsException;
import TaskManagement.exception.InvalidCredentialsException;
import TaskManagement.repository.UserRepository;
import TaskManagement.security.CustomUserDetails;
import TaskManagement.security.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public UserResponse registerUser(RegisterRequest request) {
        String email = normalizeEmail(request.getEmail());

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new EmailAlreadyExistsException(
                    "Email already registered: " + email);
        }

        User user = new User();
        user.setFullName(request.getFullName().trim());
        user.setEmail(email);
        // Always store a BCrypt hash; never store the submitted password.
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        User savedUser = userRepository.save(user);
        return new UserResponse(
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getCreatedAt());
    }

    @Transactional
    public AuthResponse loginUser(LoginRequest request) {
        String email = normalizeEmail(request.getEmail());

        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new InvalidCredentialsException(
                        "Invalid email or password"));

        String submittedPassword = request.getPassword();
        String storedPassword = user.getPassword();
        boolean passwordMatches = false;

        try {
            passwordMatches = passwordEncoder.matches(
                    submittedPassword, storedPassword);
        } catch (IllegalArgumentException ignored) {
            // A malformed legacy hash is treated as a failed password check.
        }

        /*
         * Compatibility for accounts created by an earlier development version
         * that may have stored a plain-text password. A successful legacy login
         * immediately upgrades that row to BCrypt. New registrations always use
         * BCrypt and this branch is never used for BCrypt hashes.
         */
        if (!passwordMatches && !looksLikeBcryptHash(storedPassword)
                && submittedPassword.equals(storedPassword)) {
            user.setPassword(passwordEncoder.encode(submittedPassword));
            userRepository.save(user);
            passwordMatches = true;
        }

        if (!passwordMatches) {
            throw new InvalidCredentialsException(
                    "Invalid email or password");
        }

        CustomUserDetails userDetails = new CustomUserDetails(user);
        String token = jwtService.generateToken(userDetails);

        return new AuthResponse(
                token,
                "Bearer",
                user.getId(),
                user.getFullName(),
                user.getEmail());
    }

    private String normalizeEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase(Locale.ROOT);
    }

    private boolean looksLikeBcryptHash(String value) {
        return value != null && (value.startsWith("$2a$")
                || value.startsWith("$2b$")
                || value.startsWith("$2y$"));
    }
}
