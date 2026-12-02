
package TaskManagement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import TaskManagement.dto.TaskRequest;
import TaskManagement.dto.TaskResponse;
import TaskManagement.dto.TaskStatusUpdateRequest;
import TaskManagement.security.CustomUserDetails;
import TaskManagement.service.TaskService;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    // Create Task
    @PostMapping
    public ResponseEntity<TaskResponse> createTask(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody TaskRequest request) {

        TaskResponse response = taskService.createTask(
                userDetails.getId(), request
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get All Tasks
    @GetMapping
    public ResponseEntity<List<TaskResponse>> getAllTasks(
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        List<TaskResponse> tasks =
                taskService.getAllTasks(userDetails.getId());

        return ResponseEntity.ok(tasks);
    }

    // Get Task by ID
    @GetMapping("/{taskId}")
    public ResponseEntity<TaskResponse> getTaskById(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long taskId) {

        TaskResponse response = taskService.getTaskById(
                userDetails.getId(), taskId
        );

        return ResponseEntity.ok(response);
    }

    // Update Task
    @PutMapping("/{taskId}")
    public ResponseEntity<TaskResponse> updateTask(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long taskId,
            @Valid @RequestBody TaskRequest request) {

        TaskResponse response = taskService.updateTask(
                userDetails.getId(), taskId, request
        );

        return ResponseEntity.ok(response);
    }

    // Update Task Status
    @PatchMapping("/{taskId}/status")
    public ResponseEntity<TaskResponse> updateTaskStatus(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long taskId,
            @Valid @RequestBody TaskStatusUpdateRequest request) {

        TaskResponse response = taskService.updateTaskStatus(
                userDetails.getId(),
                taskId,
                request.getStatus()
        );

        return ResponseEntity.ok(response);
    }

    // Delete Task
    @DeleteMapping("/{taskId}")
    public ResponseEntity<Void> deleteTask(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long taskId) {

        taskService.deleteTask(userDetails.getId(), taskId);

        return ResponseEntity.noContent().build();
    }
}
