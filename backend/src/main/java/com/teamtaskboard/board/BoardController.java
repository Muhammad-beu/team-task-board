package com.teamtaskboard.board;

import com.teamtaskboard.member.Member;
import com.teamtaskboard.member.MemberRepository;
import com.teamtaskboard.member.MemberResponse;
import com.teamtaskboard.task.Task;
import com.teamtaskboard.task.TaskRepository;
import com.teamtaskboard.task.TaskResponse;
import com.teamtaskboard.task.TaskService;
import java.util.List;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/board")
public class BoardController {

    private final TaskService taskService;
    private final TaskRepository taskRepository;
    private final MemberRepository memberRepository;

    public BoardController(TaskService taskService, TaskRepository taskRepository,
                           MemberRepository memberRepository) {
        this.taskService = taskService;
        this.taskRepository = taskRepository;
        this.memberRepository = memberRepository;
    }

    @GetMapping
    @Transactional(readOnly = true)
    public BoardResponse getBoard() {
        List<Member> members = memberRepository.findAllByOrderBySortOrderAsc();
        List<Task> tasks = taskService.listTasks();
        return new BoardResponse(
                members.stream().map(MemberResponse::from).toList(),
                tasks.stream().map(TaskResponse::from).toList(),
                BoardSummary.of(tasks, members),
                taskRepository.findLastChange());
    }

    /** Just the counts: how many tasks are in each column, overall and per person. */
    @GetMapping("/summary")
    @Transactional(readOnly = true)
    public BoardSummary getSummary() {
        return BoardSummary.of(taskService.listTasks(), memberRepository.findAllByOrderBySortOrderAsc());
    }
}
