import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type FocusEvent,
} from "react";

type FormData = {
  name: string;
  email: string;
  password: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function FormWithValidation() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormData, boolean>>({
    name: false,
    email: false,
    password: false,
  });

  // --- Validation function ---
  const validate = (data: FormData): FormErrors => {
    const newErrors: FormErrors = {};
    if (!data.name.trim()) newErrors.name = "Name is required.";
    if (!data.email.trim()) newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      newErrors.email = "Invalid email format.";
    if (!data.password.trim()) newErrors.password = "Password is required.";
    else if (data.password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";
    return newErrors;
  };

  // --- Handle typing (hide error for the field being edited) ---
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));

    // Hide error for this field while editing
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name as keyof FormErrors];
      return newErrors;
    });
  };

  // --- Handle blur (show error again if still invalid) ---
  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const fieldError = validate(formData)[name as keyof FormData];
    if (fieldError) {
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    } else {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }
  };

  // --- Handle submit (show all errors if invalid) ---
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newErrors = validate(formData);
    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      password: true,
    });

    if (Object.keys(newErrors).length === 0) {
      alert("Form submitted successfully!");
      console.log("Form Data:", formData);
    }
  };

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "50px auto",
        padding: 20,
        border: "1px solid #ddd",
        borderRadius: 8,
        fontFamily: "sans-serif",
      }}
    >
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        {/* Name */}
        <div style={{ marginBottom: 16 }}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ display: "block", width: "100%", padding: 8 }}
          />
          {touched.name && errors.name && (
            <span style={{ color: "red", fontSize: 12 }}>{errors.name}</span>
          )}
        </div>

        {/* Email */}
        <div style={{ marginBottom: 16 }}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ display: "block", width: "100%", padding: 8 }}
          />
          {touched.email && errors.email && (
            <span style={{ color: "red", fontSize: 12 }}>{errors.email}</span>
          )}
        </div>

        {/* Password */}
        <div style={{ marginBottom: 16 }}>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            style={{ display: "block", width: "100%", padding: 8 }}
          />
          {touched.password && errors.password && (
            <span style={{ color: "red", fontSize: 12 }}>
              {errors.password}
            </span>
          )}
        </div>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            fontSize: 16,
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
}
