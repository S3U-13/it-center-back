"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. projects
    await queryInterface.createTable("projects", {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      uuid: {
        type: Sequelize.CHAR(36),
        allowNull: false,
        unique: true,
      },
      title: {
        type: Sequelize.STRING(180),
        allowNull: false,
      },
      category: {
        type: Sequelize.STRING(80),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM(
          "not_started",
          "in_progress",
          "under_review",
          "completed",
        ),
        allowNull: false,
        defaultValue: "not_started",
      },
      priority: {
        type: Sequelize.ENUM("low", "medium", "high", "urgent"),
        allowNull: false,
        defaultValue: "medium",
      },
      due_at: {
        type: Sequelize.DATE(3),
        allowNull: true,
      },
      production_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      staging_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      repository_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      total_tasks: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      completed_tasks: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      progress_percent: {
        type: Sequelize.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      attachments_count: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      comments_count: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      created_by: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      deleted_at_unix: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      deleted_at: {
        type: Sequelize.DATE(3),
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
    });

    await queryInterface.addIndex(
      "projects",
      ["deleted_at_unix", "status", "due_at", "id"],
      {
        name: "idx_projects_list",
      },
    );

    // 2. project_members
    await queryInterface.createTable("project_members", {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      project_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: "projects", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      user_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      role_title: {
        type: Sequelize.STRING(100),
        allowNull: false,
        defaultValue: "Member",
      },
      access_level: {
        type: Sequelize.ENUM("owner", "admin", "member", "viewer"),
        allowNull: false,
        defaultValue: "member",
      },
      created_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
    });

    await queryInterface.addIndex(
      "project_members",
      ["project_id", "user_id"],
      {
        unique: true,
        name: "uq_project_members_unique",
      },
    );
    await queryInterface.addIndex(
      "project_members",
      ["user_id", "project_id"],
      {
        name: "idx_project_members_user",
      },
    );

    // 3. project_tasks
    await queryInterface.createTable("project_tasks", {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      uuid: {
        type: Sequelize.CHAR(36),
        allowNull: false,
        unique: true,
      },
      project_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: "projects", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      track_name: {
        type: Sequelize.STRING(100),
        allowNull: false,
        defaultValue: "General",
      },
      title: {
        type: Sequelize.STRING(180),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM("todo", "in_progress", "under_review", "done"),
        allowNull: false,
        defaultValue: "todo",
      },
      priority: {
        type: Sequelize.ENUM("low", "medium", "high", "urgent"),
        allowNull: false,
        defaultValue: "medium",
      },
      progress_percent: {
        type: Sequelize.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      start_at: {
        type: Sequelize.DATE(3),
        allowNull: true,
      },
      end_at: {
        type: Sequelize.DATE(3),
        allowNull: true,
      },
      due_at: {
        type: Sequelize.DATE(3),
        allowNull: true,
      },
      completed_at: {
        type: Sequelize.DATE(3),
        allowNull: true,
      },
      attachments_count: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      comments_count: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      created_by: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      deleted_at_unix: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      deleted_at: {
        type: Sequelize.DATE(3),
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
    });

    await queryInterface.addIndex(
      "project_tasks",
      ["project_id", "deleted_at_unix", "status", "due_at"],
      { name: "idx_tasks_board" },
    );
    await queryInterface.addIndex(
      "project_tasks",
      ["project_id", "deleted_at_unix", "start_at", "end_at"],
      { name: "idx_tasks_timeline" },
    );
    await queryInterface.addIndex(
      "project_tasks",
      ["project_id", "deleted_at_unix", "due_at", "completed_at"],
      { name: "idx_tasks_milestone" },
    );

    // 4. project_task_assignees
    await queryInterface.createTable("project_task_assignees", {
      task_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
        references: { model: "project_tasks", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      user_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
      },
      assigned_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
    });

    await queryInterface.addIndex(
      "project_task_assignees",
      ["user_id", "task_id"],
      {
        name: "idx_task_assignees_user",
      },
    );

    // 5. project_meetings
    await queryInterface.createTable("project_meetings", {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      uuid: {
        type: Sequelize.CHAR(36),
        allowNull: false,
        unique: true,
      },
      project_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: "projects", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      title: {
        type: Sequelize.STRING(180),
        allowNull: false,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      scheduled_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
      duration_minutes: {
        type: Sequelize.SMALLINT.UNSIGNED,
        allowNull: false,
        defaultValue: 60,
      },
      meeting_url: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      attachments_count: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      comments_count: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      created_by: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      deleted_at_unix: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      deleted_at: {
        type: Sequelize.DATE(3),
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
    });

    await queryInterface.addIndex(
      "project_meetings",
      ["project_id", "deleted_at_unix", "scheduled_at"],
      { name: "idx_meetings_upcoming" },
    );

    // 6. project_meeting_attendees
    await queryInterface.createTable("project_meeting_attendees", {
      meeting_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
        references: { model: "project_meetings", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      user_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
      },
      rsvp_status: {
        type: Sequelize.ENUM("invited", "accepted", "declined"),
        allowNull: false,
        defaultValue: "invited",
      },
    });

    await queryInterface.addIndex(
      "project_meeting_attendees",
      ["user_id", "meeting_id"],
      {
        name: "idx_meeting_attendees_user",
      },
    );

    // 7. project_attachments
    await queryInterface.createTable("project_attachments", {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      uuid: {
        type: Sequelize.CHAR(36),
        allowNull: false,
        unique: true,
      },
      project_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: "projects", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      target_type: {
        type: Sequelize.ENUM("project", "task", "meeting"),
        allowNull: false,
      },
      target_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      original_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      storage_key: {
        type: Sequelize.STRING(512),
        allowNull: false,
      },
      mime_type: {
        type: Sequelize.STRING(120),
        allowNull: false,
      },
      size_bytes: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      sha256_hash: {
        type: Sequelize.CHAR(64),
        allowNull: false,
      },
      uploaded_by: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
    });

    await queryInterface.addIndex(
      "project_attachments",
      ["target_type", "target_id", "id"],
      {
        name: "idx_attachments_target",
      },
    );
    await queryInterface.addIndex("project_attachments", ["project_id", "id"], {
      name: "idx_attachments_project",
    });

    // 8. project_comments
    await queryInterface.createTable("project_comments", {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      uuid: {
        type: Sequelize.CHAR(36),
        allowNull: false,
        unique: true,
      },
      project_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: "projects", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      target_type: {
        type: Sequelize.ENUM("project", "task", "meeting"),
        allowNull: false,
      },
      target_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      user_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      body: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      deleted_at_unix: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
      },
      deleted_at: {
        type: Sequelize.DATE(3),
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
    });

    await queryInterface.addIndex(
      "project_comments",
      ["target_type", "target_id", "deleted_at_unix", "id"],
      { name: "idx_comments_target" },
    );
    await queryInterface.addIndex(
      "project_comments",
      ["project_id", "deleted_at_unix", "id"],
      { name: "idx_comments_project" },
    );

    // 9. project_activity_logs (Append-Only Immutable Audit Feed)
    await queryInterface.createTable("project_activity_logs", {
      id: {
        type: Sequelize.BIGINT.UNSIGNED,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      project_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: "projects", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      actor_user_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
      },
      action_type: {
        type: Sequelize.STRING(64),
        allowNull: false,
      },
      summary: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      metadata: {
        type: Sequelize.JSON,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE(3),
        allowNull: false,
      },
    });

    await queryInterface.addIndex(
      "project_activity_logs",
      ["project_id", "id"],
      {
        name: "idx_activity_cursor",
      },
    );
  },

  async down(queryInterface) {
    // Drop in reverse dependency order to avoid FK constraint errors
    await queryInterface.dropTable("project_activity_logs");
    await queryInterface.dropTable("project_comments");
    await queryInterface.dropTable("project_attachments");
    await queryInterface.dropTable("project_meeting_attendees");
    await queryInterface.dropTable("project_meetings");
    await queryInterface.dropTable("project_task_assignees");
    await queryInterface.dropTable("project_tasks");
    await queryInterface.dropTable("project_members");
    await queryInterface.dropTable("projects");
  },
};
