package com.teamtaskboard.board;

import static com.teamtaskboard.TestData.member;
import static com.teamtaskboard.TestData.task;
import static org.assertj.core.api.Assertions.assertThat;

import com.teamtaskboard.member.Member;
import com.teamtaskboard.task.TaskStatus;
import java.util.List;
import org.junit.jupiter.api.Test;

class BoardSummaryTest {

    private final Member personA = member("em");
    private final Member personB = member("ma");

    @Test
    void countsTasksInEachColumn() {
        BoardSummary summary = BoardSummary.of(List.of(
                task("A", personA, TaskStatus.TODO),
                task("B", personA, TaskStatus.TODO),
                task("C", personB, TaskStatus.IN_PROGRESS),
                task("D", personB, TaskStatus.DONE)), List.of(personA, personB));

        assertThat(summary.total()).isEqualTo(4);
        assertThat(summary.count(TaskStatus.TODO)).isEqualTo(2);
        assertThat(summary.count(TaskStatus.IN_PROGRESS)).isEqualTo(1);
        assertThat(summary.count(TaskStatus.DONE)).isEqualTo(1);
    }

    @Test
    void emptyBoardHasZeroInEveryColumn() {
        BoardSummary summary = BoardSummary.of(List.of(), List.of(personA));

        assertThat(summary.total()).isZero();
        for (TaskStatus status : TaskStatus.values()) {
            assertThat(summary.count(status)).isZero();
        }
        assertThat(summary.byMember().get("em")).containsValues(0, 0, 0);
    }
    @Test
    void countsTasksForEachPerson() {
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
    @Test
    void personWithNoTasksHasZeroEverywhere() {
        Member personC = member("ra");
        BoardSummary summary = BoardSummary.of(List.of(
                task("A", personA, TaskStatus.TODO)), List.of(personA, personC));

        for (TaskStatus status : TaskStatus.values()) {
            assertThat(summary.byMember().get("ra").get(status)).isZero();
        }
    }
}
