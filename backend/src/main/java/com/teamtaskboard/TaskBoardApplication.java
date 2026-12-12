package com.teamtaskboard;

import com.teamtaskboard.common.DatabaseUrl;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class TaskBoardApplication {

    public static void main(String[] args) {
        useDatabaseUrlIfSet(System.getenv("DATABASE_URL"));
        SpringApplication.run(TaskBoardApplication.class, args);
    }

    /**
     * Hosts like Neon give one connection string (DATABASE_URL). If it is set, use it
     * instead of the separate DB_URL / DB_USERNAME / DB_PASSWORD settings.
     */
    static void useDatabaseUrlIfSet(String databaseUrl) {
        if (databaseUrl == null || databaseUrl.isBlank()) {
            return;
        }
        DatabaseUrl parsed = DatabaseUrl.parse(databaseUrl);
        System.setProperty("spring.datasource.url", parsed.jdbcUrl());
        if (parsed.username() != null) {
            System.setProperty("spring.datasource.username", parsed.username());
        }
        if (parsed.password() != null) {
            System.setProperty("spring.datasource.password", parsed.password());
        }
    }
}
