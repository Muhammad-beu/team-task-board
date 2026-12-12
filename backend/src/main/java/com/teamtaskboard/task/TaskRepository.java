package com.teamtaskboard.task;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface TaskRepository extends JpaRepository<Task, Long> {

    /** Tasks on the board (not deleted), oldest first. */
    List<Task> findAllByDeletedAtIsNullOrderByIdAsc();

    Optional<Task> findByIdAndDeletedAtIsNull(Long id);

    /** When anything on the board last changed, deletes included. Null if there are no tasks. */
    @Query("select max(t.updatedAt) from Task t")
    Instant findLastChange();
}
