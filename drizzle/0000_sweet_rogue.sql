CREATE TABLE `proposal_leads` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`units` integer NOT NULL,
	`residents` integer,
	`space` text NOT NULL,
	`city` text NOT NULL,
	`condominium` text NOT NULL,
	`contact_name` text NOT NULL,
	`phone` text NOT NULL,
	`email` text NOT NULL,
	`administrator` text,
	`preferred_time` text,
	`consent` integer NOT NULL,
	`notification_status` text DEFAULT 'pending' NOT NULL
);
