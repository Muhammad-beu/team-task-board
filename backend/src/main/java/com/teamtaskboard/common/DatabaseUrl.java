package com.teamtaskboard.common;

import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

/**
 * Turns a connection string like the one Neon and Vercel give
 * ({@code postgresql://user:password@host/db?sslmode=require})
 * into the JDBC url, username and password that Spring Boot needs.
 */
public record DatabaseUrl(String jdbcUrl, String username, String password) {

    public static DatabaseUrl parse(String connectionString) {
        URI uri = URI.create(connectionString.trim());
        String scheme = uri.getScheme();
        if (!"postgres".equals(scheme) && !"postgresql".equals(scheme)) {
            throw new IllegalArgumentException("DATABASE_URL must start with postgresql:// or postgres://");
        }
        if (uri.getHost() == null || uri.getPath() == null || uri.getPath().length() <= 1) {
            throw new IllegalArgumentException("DATABASE_URL needs a host and a database name");
        }

        StringBuilder jdbcUrl = new StringBuilder("jdbc:postgresql://").append(uri.getHost());
        if (uri.getPort() != -1) {
            jdbcUrl.append(':').append(uri.getPort());
        }
        jdbcUrl.append(uri.getRawPath());
        String query = jdbcQuery(uri.getRawQuery());
        if (!query.isEmpty()) {
            jdbcUrl.append('?').append(query);
        }

        String[] userInfo = uri.getRawUserInfo() == null ? new String[0] : uri.getRawUserInfo().split(":", 2);
        String username = userInfo.length > 0 ? decode(userInfo[0]) : null;
        String password = userInfo.length > 1 ? decode(userInfo[1]) : null;
        return new DatabaseUrl(jdbcUrl.toString(), username, password);
    }

    /** Keeps the options (like sslmode=require), renaming the one the Java driver spells differently. */
    private static String jdbcQuery(String rawQuery) {
        if (rawQuery == null || rawQuery.isEmpty()) {
            return "";
        }
        List<String> options = new ArrayList<>();
        for (String option : rawQuery.split("&")) {
            options.add(option.startsWith("channel_binding=")
                    ? "channelBinding=" + option.substring("channel_binding=".length())
                    : option);
        }
        return String.join("&", options);
    }

    private static String decode(String value) {
        return URLDecoder.decode(value, StandardCharsets.UTF_8);
    }
}
