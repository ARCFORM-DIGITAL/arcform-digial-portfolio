"use client";

import { useState, type FormEvent } from "react";

type RequiredField = "firstName" | "surname" | "email" | "service";
type FormErrors = Partial<Record<RequiredField, string>>;

export default function ContactEnquiryForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [validated, setValidated] = useState(false);
  const hasErrors = Object.keys(errors).length > 0;

  function clearError(field: RequiredField) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setValidated(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const firstName = formData.get("firstName");
    const surname = formData.get("surname");
    const email = formData.get("email");
    const service = formData.get("service");
    const emailInput = form.querySelector<HTMLInputElement>("#contact-email");
    const nextErrors: FormErrors = {};

    if (typeof firstName !== "string" || !firstName.trim()) {
      nextErrors.firstName = "Enter your first name.";
    }
    if (typeof surname !== "string" || !surname.trim()) {
      nextErrors.surname = "Enter your surname.";
    }
    if (typeof email !== "string" || !email.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (emailInput?.validity.typeMismatch) {
      nextErrors.email = "Enter a valid email address, such as name@example.com.";
    }
    if (typeof service !== "string" || !service) {
      nextErrors.service = "Choose what you are enquiring about.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setValidated(false);
      const requiredFields: RequiredField[] = [
        "firstName",
        "surname",
        "email",
        "service",
      ];
      const firstInvalidField = requiredFields.find(
        (field) => nextErrors[field] !== undefined,
      );
      if (firstInvalidField) {
        form.querySelector<HTMLElement>(`#contact-${firstInvalidField}`)?.focus();
      }
      return;
    }

    setValidated(true);
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      {hasErrors && (
        <p className="contact-form__error-summary" role="alert">
          Please review the highlighted fields and try again.
        </p>
      )}

      <div className="contact-form__name-fields">
        <div className="contact-form__field">
          <label htmlFor="contact-firstName">First name <span aria-hidden="true">*</span></label>
          <input
            autoComplete="given-name"
            aria-describedby={errors.firstName ? "contact-firstName-error" : undefined}
            aria-invalid={Boolean(errors.firstName)}
            id="contact-firstName"
            name="firstName"
            onChange={() => clearError("firstName")}
            required
          />
          {errors.firstName && (
            <p className="contact-form__field-error" id="contact-firstName-error">
              {errors.firstName}
            </p>
          )}
        </div>

        <div className="contact-form__field">
          <label htmlFor="contact-surname">Surname <span aria-hidden="true">*</span></label>
          <input
            autoComplete="family-name"
            aria-describedby={errors.surname ? "contact-surname-error" : undefined}
            aria-invalid={Boolean(errors.surname)}
            id="contact-surname"
            name="surname"
            onChange={() => clearError("surname")}
            required
          />
          {errors.surname && (
            <p className="contact-form__field-error" id="contact-surname-error">
              {errors.surname}
            </p>
          )}
        </div>
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span></label>
        <input
          autoComplete="email"
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          aria-invalid={Boolean(errors.email)}
          id="contact-email"
          name="email"
          onChange={() => clearError("email")}
          required
          type="email"
        />
        {errors.email && (
          <p className="contact-form__field-error" id="contact-email-error">
            {errors.email}
          </p>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-service">
          What are you enquiring about? <span aria-hidden="true">*</span>
        </label>
        <select
          aria-describedby={errors.service ? "contact-service-error" : undefined}
          aria-invalid={Boolean(errors.service)}
          defaultValue=""
          id="contact-service"
          name="service"
          onChange={() => clearError("service")}
          required
        >
          <option disabled value="">Choose an enquiry type</option>
          <option>Website Development</option>
          <option>Website Design</option>
          <option>E-commerce Website</option>
          <option>Website Maintenance</option>
          <option>IT Solutions</option>
          <option>Other</option>
        </select>
        {errors.service && (
          <p className="contact-form__field-error" id="contact-service-error">
            {errors.service}
          </p>
        )}
      </div>

      <div className="contact-form__field">
        <label htmlFor="contact-description">
          Project description <span className="contact-form__optional">(optional)</span>
        </label>
        <textarea
          id="contact-description"
          name="description"
          onChange={() => setValidated(false)}
          placeholder="A few details about your project, goals, or timeline..."
          rows={5}
        />
      </div>

      <p className="contact-form__disclaimer">
        This form currently validates in your browser only. It does not send or save your enquiry.
      </p>

      <button className="contact-form__submit" type="submit">
        Send Enquiry <span aria-hidden="true">↗</span>
      </button>

      {validated && (
        <div aria-live="polite" className="contact-form__success" role="status">
          <strong>Your details passed validation.</strong>
          <span>
            This enquiry has not been sent or received. Connect an email service or backend
            before submissions can reach ARCFORM DIGITAL.
          </span>
        </div>
      )}
    </form>
  );
}
