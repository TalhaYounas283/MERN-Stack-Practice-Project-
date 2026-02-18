import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { userService } from "../Service/UserServices";
import type { FormErrors, User } from "../Interface/Interface";

export const useUserForm = (mode: "create" | "update", userId?: string) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<Omit<User, "id">>({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch user data if we are in update mode
  useEffect(() => {
    if (mode === "update" && userId) {
      const fetchUser = async () => {
        try {
          const data = await userService.getById(userId);
          setUser({ name: data.name, email: data.email, password: "", role: data.role }); 
        } catch (error) {
          toast.error("Failed to load user data");
          navigate("/");
        }
      };
      fetchUser();
    }
  }, [mode, userId, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
    // Clear specific error on type
    if (errors[name as keyof FormErrors]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!user.name.trim()) newErrors.name = "Full Name is required";

    if (!user.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(user.email)) {
      newErrors.email = "Email is invalid";
    }


    // Only validate password if creating or if it's provided during update
    if (mode === "create" || user.password) {
      if (!user.password) {
        newErrors.password = "Password is required";
      } else if (user.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      if (mode === "create") {
        await userService.create(user);
        toast.success("User created successfully");
      } else if (mode === "update") {
        // Don't send empty password if user didn't change it
        const dataToSend = user.password
          ? user
          : { name: user.name, email: user.email, role: user.role };
        await userService.update(userId, dataToSend);
        toast.success("User updated successfully");
      }
      navigate("/");
    } catch (error: any) {
      toast.error("user already exists");
    } finally {
      setIsSubmitting(false);
    }
  };

  return { user, errors, isSubmitting, handleChange, handleSubmit, mode };
};
