import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

export default function RegisterForm() {
  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      password: Yup.string()
        .min(8, "Пароль должен быть больше 8 символов")
        .matches(/[A-Za-z]/, "Пароль должен содержать буквы")
        .matches(/\d/, "Пароль должен содержать цифры")
        .required("Введите пароль"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Пароли должны совпадать")
        .required("Подтвердите пароль"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await fetch("https://example.com/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        const data = await response.json();
        alert("✅ Данные успешно отправлены: " + JSON.stringify(data));
      } catch (error) {
        alert("❌ Ошибка при отправке данных");
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col gap-3 w-64">
      <label>Пароль</label>
      <input
        type="password"
        name="password"
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-2 rounded"
      />
      {formik.touched.password && formik.errors.password && (
        <div className="text-red-500 text-sm">{formik.errors.password}</div>
      )}

      <label>Подтвердите пароль</label>
      <input
        type="password"
        name="confirmPassword"
        value={formik.values.confirmPassword}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        className="border p-2 rounded"
      />
      {formik.touched.confirmPassword && formik.errors.confirmPassword && (
        <div className="text-red-500 text-sm">
          {formik.errors.confirmPassword}
        </div>
      )}

      <button
        type="submit"
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Отправить
      </button>
    </form>
  );
}
