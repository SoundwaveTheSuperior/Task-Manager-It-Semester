package pl.vistula.taskmanager.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import pl.vistula.taskmanager.model.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {
}
