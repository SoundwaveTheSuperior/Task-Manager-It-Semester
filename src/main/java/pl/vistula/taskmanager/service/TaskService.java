package pl.vistula.taskmanager.service;

import java.util.List;
import java.util.Locale;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.vistula.taskmanager.api.TaskRequest;
import pl.vistula.taskmanager.model.Task;
import pl.vistula.taskmanager.model.TaskPriority;
import pl.vistula.taskmanager.model.TaskStatus;
import pl.vistula.taskmanager.repository.TaskRepository;

@Service
@Transactional
public class TaskService {
    private final TaskRepository repository;

    public TaskService(TaskRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public List<Task> list(String query, TaskStatus status, TaskPriority priority) {
        String normalizedQuery = query == null ? "" : query.trim().toLowerCase(Locale.ROOT);
        return repository.findAll(Sort.by(Sort.Direction.DESC, "id")).stream()
            .filter(task -> status == null || task.getStatus() == status)
            .filter(task -> priority == null || task.getPriority() == priority)
            .filter(task -> normalizedQuery.isEmpty()
                || contains(task.getTitle(), normalizedQuery)
                || contains(task.getDescription(), normalizedQuery)
                || contains(task.getCategory(), normalizedQuery))
            .toList();
    }

    @Transactional(readOnly = true)
    public Task get(Long id) {
        return repository.findById(id).orElseThrow(() -> new TaskNotFoundException(id));
    }

    public Task create(TaskRequest request) {
        return repository.save(new Task(request.title().trim(), clean(request.description()),
            clean(request.category()), request.priority(), request.dueDate()));
    }

    public Task update(Long id, TaskRequest request) {
        Task task = get(id);
        task.setTitle(request.title().trim());
        task.setDescription(clean(request.description()));
        task.setCategory(clean(request.category()));
        task.setPriority(request.priority() == null ? TaskPriority.MEDIUM : request.priority());
        task.setDueDate(request.dueDate());
        return repository.save(task);
    }

    public Task changeStatus(Long id, TaskStatus status) {
        Task task = get(id);
        task.setStatus(status);
        return repository.save(task);
    }

    public void delete(Long id) {
        repository.delete(get(id));
    }

    private boolean contains(String value, String query) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(query);
    }

    private String clean(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
