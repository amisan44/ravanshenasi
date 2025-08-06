"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";

export default function QuestionsPage() {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [question, setQuestion] = useState({
    text: "",
    inputType: "TEXT",
    order: 1,
    required: false,
  });
  const [optionList, setOptionList] = useState([{ text: "", score: 0 }]);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      const res = await axios.get(`/api/admin/questions?questionnaireId=${id}`);
      setQuestions(res.data);
    } catch (err) {
      alert("خطا در دریافت سوالات");
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setQuestion((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleOptionChange = (field, value, index) => {
    const updated = [...optionList];
    updated[index][field] = field === "score" ? parseInt(value) : value;
    setOptionList(updated);
  };

  const addOption = () => {
    setOptionList([...optionList, { text: "", score: 0 }]);
  };

  const resetForm = () => {
    setQuestion({
      text: "",
      inputType: "TEXT",
      order: 1,
      required: false,
    });
    setOptionList([{ text: "", score: 0 }]);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...question,
        questionnaireId: id,
        answerOptions: ["RADIO", "CHECKBOX", "DROPDOWN"].includes(question.inputType)
          ? optionList.filter(opt => opt.text).map(opt => ({
              text: opt.text,
              score: parseInt(opt.score),
            }))
          : [],
      };

      if (editingId) {
        await axios.put(`/api/admin/questions/${editingId}`, payload);
      } else {
        await axios.post("/api/admin/questions", payload);
      }

      await fetchQuestions();
      resetForm();
    } catch (err) {
      alert("خطا در ثبت اطلاعات");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (q) => {
    setEditingId(q.id);
    setQuestion({
      text: q.text,
      inputType: q.inputType,
      order: q.order,
      required: q.required,
    });
    setOptionList(q.answerOptions.map(opt => ({
      text: opt.text,
      score: opt.score || 0,
    })));
  };

  const handleDelete = async (id) => {
    if (!confirm("آیا از حذف این سوال مطمئن هستید؟")) return;
    await axios.delete(`/api/admin/questions/${id}`);
    await fetchQuestions();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold mb-4">مدیریت سوالات پرسشنامه</h1>

      <form onSubmit={handleSubmit} className="space-y-4 border p-4 rounded bg-gray-50">
        <input
          type="text"
          name="text"
          placeholder="متن سوال"
          value={question.text}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <div className="flex gap-4">
          <select
            name="inputType"
            value={question.inputType}
            onChange={handleChange}
            className="p-2 border rounded"
          >
            <option value="TEXT">متنی</option>
            <option value="RADIO">تک انتخابی</option>
            <option value="CHECKBOX">چند انتخابی</option>
            <option value="DROPDOWN">کشویی</option>
          </select>

          <input
            type="number"
            name="order"
            value={question.order}
            onChange={handleChange}
            placeholder="ترتیب"
            className="p-2 border rounded w-32"
          />

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="required"
              checked={question.required}
              onChange={handleChange}
            />
            اجباری
          </label>
        </div>

        {["RADIO", "CHECKBOX", "DROPDOWN"].includes(question.inputType) && (
          <div className="space-y-2">
            <label className="font-semibold">گزینه‌ها (با امتیاز):</label>
            {optionList.map((opt, index) => (
              <div key={index} className="flex gap-2 items-center">
                <input
                  type="text"
                  value={opt.text}
                  onChange={(e) => handleOptionChange("text", e.target.value, index)}
                  placeholder="متن گزینه"
                  className="flex-1 border p-2 rounded"
                />
                <input
                  type="number"
                  value={opt.score}
                  onChange={(e) => handleOptionChange("score", e.target.value, index)}
                  placeholder="امتیاز"
                  className="w-24 border p-2 rounded"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addOption}
              className="text-blue-600 hover:underline mt-1"
            >
              + افزودن گزینه
            </button>
          </div>
        )}

        <div className="flex gap-4">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            disabled={loading}
          >
            {editingId ? "ویرایش سوال" : "افزودن سوال"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-gray-600 hover:underline"
            >
              انصراف
            </button>
          )}
        </div>
      </form>

      <hr />

      <h2 className="text-xl font-bold mt-6">سوالات موجود:</h2>
      <ul className="space-y-4">
        {questions.map((q) => (
          <li key={q.id} className="border rounded p-4 bg-white shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <strong>{q.order}. {q.text}</strong> {" "}
                {q.required && <span className="text-red-500">(اجباری)</span>}
                <div className="text-sm text-gray-500">نوع: {q.inputType}</div>
                {q.answerOptions.length > 0 && (
                  <ul className="mt-2 list-disc ml-5 text-sm">
                    {q.answerOptions.map((opt, i) => (
                      <li key={i}>{opt.text} - <span className="text-blue-500">امتیاز: {opt.score}</span></li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(q)} className="text-blue-600 hover:underline">ویرایش</button>
                <button onClick={() => handleDelete(q.id)} className="text-red-600 hover:underline">حذف</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
