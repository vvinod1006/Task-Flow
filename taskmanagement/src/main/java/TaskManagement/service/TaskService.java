
package TaskManagement.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import TaskManagement.dto.TaskRequest;
import TaskManagement.dto.TaskResponse;
import TaskManagement.entity.Task;
import TaskManagement.entity.TaskStatus;
import TaskManagement.entity.User;
import TaskManagement.exception.ResourceNotFoundException;
import TaskManagement.repository.TaskRepository;
import TaskManagement.repository.UserRepository;

@Service
public class TaskService {

    private final TaskRepository taskRepository;
    private final UserRepository userRepository;

    // Constructor Injection
    public TaskService(
            TaskRepository taskRepository,
            UserRepository userRepository) {

        this.taskRepository = taskRepository;
        this.userRepository = userRepository;
    }

    // Create Task
    @Transactional
    public TaskResponse createTask(Long userId, TaskRequest request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with ID: " + userId
                        )
                );

        Task task = new Task();

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setPriority(request.getPriority());
        task.setDueDate(request.getDueDate());

        // Default status is TODO
        task.setUser(user);

        Task savedTask = taskRepository.save(task);

        return convertToResponse(savedTask);
    }

    // Get All Tasks of a User
    @Transactional(readOnly = true)
    public List<TaskResponse> getAllTasks(Long userId) {

        return taskRepository.findByUserId(userId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get Task by ID
    @Transactional(readOnly = true)
    public TaskResponse getTaskById(Long userId, Long taskId) {

        Task task = getOwnedTask(userId, taskId);

        return convertToResponse(task);
    }

    // Update Task
    @Transactional
    public TaskResponse updateTask(
            Long userId,
            Long taskId,
            TaskRequest request) {

        Task task = getOwnedTask(userId, taskId);

        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setPriority(request.getPriority());
        task.setDueDate(request.getDueDate());

        Task updatedTask = taskRepository.save(task);

        return convertToResponse(updatedTask);
    }

    // Update Task Status
    @Transactional
    public TaskResponse updateTaskStatus(
            Long userId,
            Long taskId,
            TaskStatus status) {

        Task task = getOwnedTask(userId, taskId);

        task.setStatus(status);

        Task updatedTask = taskRepository.save(task);

        return convertToResponse(updatedTask);
    }

    // Delete Task
    @Transactional
    public void deleteTask(Long userId, Long taskId) {

        Task task = getOwnedTask(userId, taskId);

        taskRepository.delete(task);
    }

    // Check Task Ownership
    private Task getOwnedTask(Long userId, Long taskId) {

        Task task = taskRepository.findById(taskId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Task not found with ID: " + taskId
                        )
                );

        if (!userId.equals(task.getUser().getId())) {

            throw new ResourceNotFoundException(
                    "Task not found with ID: " + taskId
            );
        }

        return task;
    }

    // Convert Entity to DTO
    private TaskResponse convertToResponse(Task task) {

        return new TaskResponse(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getStatus(),
                task.getPriority(),
                task.getDueDate(),
                task.getCreatedAt(),
                task.getUpdatedAt()
        );
    }
}
