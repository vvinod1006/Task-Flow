
package TaskManagement.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import TaskManagement.entity.Task;
import TaskManagement.entity.TaskStatus;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByUserId(Long userId);

    List<Task> findByUserIdAndStatus(
        Long userId,
        TaskStatus status
    );

    long countByUserId(Long userId);

    long countByUserIdAndStatus(
        Long userId,
        TaskStatus status
    );

    long countByUserIdAndDueDateBeforeAndStatusNot(
        Long userId,
        LocalDate date,
        TaskStatus status
    );
}
