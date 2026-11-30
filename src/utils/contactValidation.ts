export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  form?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  errors: ContactValidationErrors;
  sanitized: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();
  const honeypot = (input.honeypot ?? '').trim();

  // Honeypot spam protection
  if (honeypot.length > 0) {
    return {
      valid: false,
      isSpam: true,
      errors: {
        form: 'Submission blocked by automated spam protection.',
      },
      sanitized: { name, email, subject, message },
    };
  }

  const errors: ContactValidationErrors = {};

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please provide a brief subject.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  } else if (subject.length > 140) {
    errors.subject = 'Subject must be 140 characters or fewer.';
  }

  if (!message) {
    errors.message = 'Please enter your message.';
  } else if (message.length < 10) {
    errors.message = 'Please share a bit more detail (at least 10 characters).';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2,000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
    sanitized: { name, email, subject, message },
  };
}

export function buildMailtoHref(
  recipient: string,
  payload: { name: string; email: string; subject: string; message: string },
): string {
  const subject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
  const body = encodeURIComponent(
    `From: ${payload.name} (${payload.email})\n\n${payload.message}`,
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
