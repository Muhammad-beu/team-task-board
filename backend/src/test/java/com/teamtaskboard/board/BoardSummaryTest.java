package com.teamtaskboard.board;

import static com.teamtaskboard.TestData.member;
import static com.teamtaskboard.TestData.task;
import static org.assertj.core.api.Assertions.assertThat;

import com.teamtaskboard.member.Member;
import com.teamtaskboard.task.TaskStatus;
import java.util.List;
import org.junit.jupiter.api.Test;

class BoardSummaryTest {

    private final Member emil = member("em");
    private final Member mahammad = member("ma");

    @Test
    void countsTasksInEachColumn() {
        BoardSummary summary = BoardSummary.of(List.of(
                task("A", emil, TaskStatus.TODO),
                task("B", emil, TaskStatus.TODO),
                task("C", mahammad, TaskStatus.IN_PROGRESS),
                task("D", mahammad, TaskStatus.DONE)), List.of(emil, mahammad));

        assertThat(summary.total()).isEqualTo(4);
        assertThat(summary.count(TaskStatus.TODO)).isEqualTo(2);
        assertThat(summary.count(TaskStatus.IN_PROGRESS)).isEqualTo(1);
        assertThat(summary.count(TaskStatus.DONE)).isEqualTo(1);
    }

    @Test
    void emptyBoardHasZeroInEveryColumn() {
        BoardSummary summary = BoardSummary.of(List.of(), List.of(emil));

        assertThat(summary.total()).isZero();
        for (TaskStatus status : TaskStatus.values()) {
            assertThat(summary.count(status)).isZero();
        }
        assertThat(summary.byMember().get("em")).containsValues(0, 0, 0);
    }

    // TODO (Emil): add a test that checks summary.byMember() for each person.
}
