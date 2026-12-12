package com.teamtaskboard.common;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

class DatabaseUrlTest {

    @Test
    void convertsNeonConnectionString() {
        DatabaseUrl url = DatabaseUrl.parse(
                "postgresql://neondb_owner:secret@ep-cool-dew-123.eu-central-1.aws.neon.tech/neondb"
                        + "?sslmode=require&channel_binding=require");

        assertThat(url.jdbcUrl()).isEqualTo("jdbc:postgresql://ep-cool-dew-123.eu-central-1.aws.neon.tech/neondb"
                + "?sslmode=require&channelBinding=require");
        assertThat(url.username()).isEqualTo("neondb_owner");
        assertThat(url.password()).isEqualTo("secret");
    }

    @Test
    void keepsPortAndDecodesSpecialCharactersInPassword() {
        DatabaseUrl url = DatabaseUrl.parse("postgres://user:p%40ss%3Aword@localhost:5433/taskboard");

        assertThat(url.jdbcUrl()).isEqualTo("jdbc:postgresql://localhost:5433/taskboard");
        assertThat(url.password()).isEqualTo("p@ss:word");
    }

    @Test
    void rejectsOtherDatabases() {
        assertThatThrownBy(() -> DatabaseUrl.parse("mysql://user:pass@host/db"))
                .isInstanceOf(IllegalArgumentException.class);
    }
}
