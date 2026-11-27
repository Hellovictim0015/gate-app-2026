-- Razorpay payments: course price, admin-managed settings (keys are stored encrypted), orders and purchases.

-- Price in paise (100 paise = ₹1). 0 = free. Default ₹999 for every course.
ALTER TABLE courses ADD COLUMN price INT NOT NULL DEFAULT 99900 AFTER title;

-- Key/value settings edited from the admin panel. Secret values are AES-256-GCM encrypted by the app.
CREATE TABLE app_settings (
  k         VARCHAR(80)  NOT NULL PRIMARY KEY,
  v         TEXT         NOT NULL,
  isSecret  TINYINT(1)   NOT NULL DEFAULT 0,
  updatedAt DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- One row per checkout attempt. status becomes PAID only after the signature (or webhook) is verified.
CREATE TABLE payment_orders (
  id                VARCHAR(32)  NOT NULL PRIMARY KEY,
  userId            VARCHAR(32)  NOT NULL,
  courseId          VARCHAR(32)  NOT NULL,
  amount            INT          NOT NULL,                       -- paise
  currency          VARCHAR(3)   NOT NULL DEFAULT 'INR',
  razorpayOrderId   VARCHAR(64)  NOT NULL,
  razorpayPaymentId VARCHAR(64)  NULL,
  status            ENUM('CREATED','PAID','FAILED') NOT NULL DEFAULT 'CREATED',
  createdAt         DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  paidAt            DATETIME(3)  NULL,
  UNIQUE KEY uq_payment_orders_rzp (razorpayOrderId),
  KEY ix_payment_orders_user (userId, createdAt),
  KEY ix_payment_orders_course (courseId),
  CONSTRAINT fk_payment_orders_user FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_payment_orders_course FOREIGN KEY (courseId) REFERENCES courses (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- A user's access to a paid course.
CREATE TABLE course_purchases (
  userId    VARCHAR(32)  NOT NULL,
  courseId  VARCHAR(32)  NOT NULL,
  orderId   VARCHAR(32)  NULL,
  createdAt DATETIME(3)  NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (userId, courseId),
  CONSTRAINT fk_course_purchases_user FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_course_purchases_course FOREIGN KEY (courseId) REFERENCES courses (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
