package com.teamtaskboard.task;

import static com.teamtaskboard.TestData.NOW;
import static com.teamtaskboard.TestData.member;
import static com.teamtaskboard.TestData.task;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import com.teamtaskboard.board.BoardSummary;
import com.teamtaskboard.common.NotFoundException;
import com.teamtaskboard.member.Member;
import com.teamtaskboard.member.MemberRepository;
import java.time.Clock;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

/** Unit tests for the board rules. The repositories are mocks, so no database is needed. */
class TaskServiceTest {

    private TaskRepository taskRepository;
    private MemberRepository memberRepository;
    private TaskService service;
    private final Member personA = member("em");

    @BeforeEach
    void setUp() {
        taskRepository = mock(TaskRepository.class);
        memberRepository = mock(MemberRepository.class);
        Clock fixedClock = Clock.fixed(NOW, ZoneOffset.UTC);
        service = new TaskService(taskRepository, memberRepository, fixedClock);

        when(memberRepository.findById("em")).thenReturn(Optional.of(personA));
        when(taskRepository.save(any(Task.class))).thenAnswer(call -> call.getArgument(0));
    }

    @Test
    void createTaskTrimsTitleAndKeepsColumn() {
        Task created = service.createTask(new TaskRequest("  Write tests  ", null, "em", TaskStatus.TODO));

        assertThat(created.getTitle()).isEqualTo("Write tests");
        assertThat(created.getDescription()).isEmpty();
        assertThat(created.getMember()).isEqualTo(personA);
        assertThat(created.getStatus()).isEqualTo(TaskStatus.TODO);
    }

    @Test
    void createTaskFailsForUnknownPerson() {
        TaskRequest request = new TaskRequest("Task", "", "nobody", TaskStatus.TODO);

        assertThatThrownBy(() -> service.createTask(request)).isInstanceOf(NotFoundException.class);
    }

    @Test
    void moveTaskChangesColumn() {
        Task task = task("Build columns", personA, TaskStatus.TODO);
        when(taskRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(task));

        service.moveTask(1L, TaskStatus.IN_PROGRESS);

        assertThat(task.getStatus()).isEqualTo(TaskStatus.IN_PROGRESS);
    }

    @Test
    void deleteThenRestoreBringsTaskBack() {
        Task task = task("Delete me", personA, TaskStatus.DONE);
        when(taskRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(task));
        when(taskRepository.findById(1L)).thenReturn(Optional.of(task));

        service.deleteTask(1L);
        assertThat(task.isDeleted()).isTrue();

        service.restoreTask(1L);
        assertThat(task.isDeleted()).isFalse();
    }
    @Test
    void updateTaskChangesTitlePersonAndColumn() {
        Member personC = member("ra");
        when(memberRepository.findById("ra")).thenReturn(Optional.of(personC));
        Task task = task("Old title", personA, TaskStatus.TODO);
        when(taskRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(task));

        service.updateTask(1L, new TaskRequest("  New title  ", "New description", "ra", TaskStatus.DONE));

        assertThat(task.getTitle()).isEqualTo("New title");
        assertThat(task.getDescription()).isEqualTo("New description");
        assertThat(task.getMember()).isEqualTo(personC);
        assertThat(task.getStatus()).isEqualTo(TaskStatus.DONE);
    }
    @Test
    void moveTaskFailsForUnknownTask() {
        assertThatThrownBy(() -> service.moveTask(99L, TaskStatus.DONE))
                .isInstanceOf(NotFoundException.class);
    }
    @Test
    void deleteTaskFailsForUnknownTask() {
        assertThatThrownBy(() -> service.deleteTask(99L))
                .isInstanceOf(NotFoundException.class);
    }
    @Test
    void updateTaskFailsForUnknownPerson() {
        Task task = task("Some task", personA, TaskStatus.TODO);
        when(taskRepository.findByIdAndDeletedAtIsNull(1L)).thenReturn(Optional.of(task));
        TaskRequest request = new TaskRequest("Some task", "", "nobody", TaskStatus.TODO);

        assertThatThrownBy(() -> service.updateTask(1L, request))
                .isInstanceOf(NotFoundException.class);
        assertThat(task.getMember()).isEqualTo(personA);
    }
    @Test
    void restoreTaskThatIsNotDeletedStaysOnBoard() {
        Task task = task("Still here", personA, TaskStatus.IN_PROGRESS);
        when(taskRepository.findById(1L)).thenReturn(Optional.of(task));

        service.restoreTask(1L);

        assertThat(task.isDeleted()).isFalse();
        assertThat(task.getStatus()).isEqualTo(TaskStatus.IN_PROGRESS);
    }
    @Test
    void createTaskTrimsDescription() {
        Task created = service.createTask(new TaskRequest("Slides", "  Ten slides  ", "em", TaskStatus.TODO));

        assertThat(created.getDescription()).isEqualTo("Ten slides");
    }
    @Test
    void countsTasksForEachPerson() {
        Member personB = member("ma");
        BoardSummary summary = BoardSummary.of(List.of(
                task("A", personA, TaskStatus.TODO),
                task("B", personA, TaskStatus.DONE),
                task("C", personB, TaskStatus.IN_PROGRESS)), List.of(personA, personB));

        assertThat(summary.byMember().get("em").get(TaskStatus.TODO)).isEqualTo(1);
        assertThat(summary.byMember().get("em").get(TaskStatus.IN_PROGRESS)).isEqualTo(0);
        assertThat(summary.byMember().get("em").get(TaskStatus.DONE)).isEqualTo(1);
        assertThat(summary.byMember().get("ma").get(TaskStatus.TODO)).isEqualTo(0);
        assertThat(summary.byMember().get("ma").get(TaskStatus.IN_PROGRESS)).isEqualTo(1);
        assertThat(summary.byMember().get("ma").get(TaskStatus.DONE)).isEqualTo(0);
    }
    // and for moving or deleting a task id that does not exist.
}
