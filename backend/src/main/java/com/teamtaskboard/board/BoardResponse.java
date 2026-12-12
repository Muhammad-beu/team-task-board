package com.teamtaskboard.board;

import com.teamtaskboard.member.MemberResponse;
import com.teamtaskboard.task.TaskResponse;
import java.time.Instant;
import java.util.List;

/** Everything the frontend needs to draw the board, in one request. */
public record BoardResponse(
        List<MemberResponse> members,
        List<TaskResponse> tasks,
        BoardSummary summary,
        Instant lastSavedAt) {
}
