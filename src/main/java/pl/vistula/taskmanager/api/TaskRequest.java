package pl.vistula.taskmanager.api;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import pl.vistula.taskmanager.model.TaskPriority;

public record TaskRequest(
    @NotBlank(message = "Title is required")
    @Size(max = 120, message = "Title must be 120 characters or fewer")
    String title,
    @Size(max = 1000, message = "Description must be 1000 characters or fewer")
    String description,
    @Size(max = 60, message = "Category must be 60 characters or fewer")
    String category,
    TaskPriority priority,
    LocalDate dueDate
) {
}
