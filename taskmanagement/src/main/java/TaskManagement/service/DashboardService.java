
package TaskManagement.service;

import java.time.LocalDate;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import TaskManagement.dto.DashboardResponse;
import TaskManagement.entity.TaskStatus;
import TaskManagement.repository.TaskRepository;

@Service
public class DashboardService {

    private final TaskRepository taskRepository;

    public DashboardService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    @Transactional(readOnly = true)
    public DashboardResponse getDashboard(Long userId) {

        long totalTasks =
            taskRepository.countByUserId(userId);

        long todoTasks =
            taskRepository.countByUserIdAndStatus(
                userId, TaskStatus.TODO
            );

        long inProgressTasks =
            taskRepository.countByUserIdAndStatus(
                userId, TaskStatus.IN_PROGRESS
            );

        long completedTasks =
            taskRepository.countByUserIdAndStatus(
                userId, TaskStatus.COMPLETED
            );

        long overdueTasks =
            taskRepository.countByUserIdAndDueDateBeforeAndStatusNot(
                userId,
                LocalDate.now(),
                TaskStatus.COMPLETED
            );

        return new DashboardResponse(
            totalTasks,
            todoTasks,
            inProgressTasks,
            completedTasks,
            overdueTasks
        );
    }
}
