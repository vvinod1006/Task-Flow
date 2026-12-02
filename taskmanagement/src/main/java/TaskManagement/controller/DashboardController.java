
package TaskManagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import TaskManagement.dto.DashboardResponse;
import TaskManagement.security.CustomUserDetails;
import TaskManagement.service.DashboardService;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    // Get logged-in user's dashboard
    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboard(
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        DashboardResponse response =
                dashboardService.getDashboard(userDetails.getId());

        return ResponseEntity.ok(response);
    }
}
