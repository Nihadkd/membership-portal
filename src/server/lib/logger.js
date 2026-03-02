import { env } from "@/server/config/env";

const levels = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

function shouldLog(level) {
  return levels[level] >= levels[env.LOG_LEVEL];
}

function write(level, message, metadata = {}) {
  if (!shouldLog(level)) {
    return;
  }

  const payload = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...metadata,
  };

  const output = JSON.stringify(payload);

  if (level === "error") {
    console.error(output);
    return;
  }

  if (level === "warn") {
    console.warn(output);
    return;
  }

  console.log(output);
}

export const logger = {
  debug(message, metadata) {
    write("debug", message, metadata);
  },
  info(message, metadata) {
    write("info", message, metadata);
  },
  warn(message, metadata) {
    write("warn", message, metadata);
  },
  error(message, metadata) {
    write("error", message, metadata);
  },
};
