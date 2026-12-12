package com.teamtaskboard.task;

import com.teamtaskboard.common.NotFoundException;
import com.teamtaskboard.member.Member;
import com.teamtaskboard.member.MemberRepository;
import java.time.Clock;
import java.time.Instant;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** All the rules for adding, editing, moving and deleting tasks. */
@Service
@Transactional
public class TaskService {

    private final TaskRepository taskRepository;
    private final MemberRepository memberRepository;
    private final Clock clock;

    public TaskService(TaskRepository taskRepository, MemberRepository memberRepository, Clock clock) {
        this.taskRepository = taskRepository;
        this.memberRepository = memberRepository;
        this.clock = clock;
    }

    @Transactional(readOnly = true)
    public List<Task> listTasks() {
        return taskRepository.findAllByDeletedAtIsNullOrderByIdAsc();
    }

    @Transactional(readOnly = true)
    public Task getTask(Long id) {
        return findActiveTask(id);
    }

    public Task createTask(TaskRequest request) {
        Member member = findMember(request.memberId());
        Task task = new Task(cleanTitle(request.title()), cleanDescription(request.description()),
                member, request.status(), now());
        return taskRepository.save(task);
    }

    public Task updateTask(Long id, TaskRequest request) {
        Task task = findActiveTask(id);
        Member member = findMember(request.memberId());
        task.updateDetails(cleanTitle(request.title()), cleanDescription(request.description()),
                member, request.status(), now());
        return task;
    }

    public Task moveTask(Long id, TaskStatus newStatus) {
        Task task = findActiveTask(id);
        if (task.getStatus() != newStatus) {
            task.moveTo(newStatus, now());
        }
        return task;
    }

    /** Hides the task from the board. It stays in the database so it can be restored. */
    public void deleteTask(Long id) {
        Task task = findActiveTask(id);
        task.markDeleted(now());
    }

    /** Undo for {@link #deleteTask(Long)}. */
    public Task restoreTask(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Task " + id + " was not found."));
        if (task.isDeleted()) {
            task.restore(now());
        }
        return task;
    }

    private Task findActiveTask(Long id) {
        return taskRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new NotFoundException("Task " + id + " was not found."));
    }

    private Member findMember(String memberId) {
        return memberRepository.findById(memberId)
                .orElseThrow(() -> new NotFoundException("Team member '" + memberId + "' was not found."));
    }

    private static String cleanTitle(String title) {
        return title.trim();
    }

    private static String cleanDescription(String description) {
        return description == null ? "" : description.trim();
    }

    private Instant now() {
        return clock.instant();
    }
}
