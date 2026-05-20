import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Form, Input, Button, message, Spin } from "antd";
import api from "../services/api"; // your axios instance

const FillForm = () => {
  const { userId, token } = useParams();
  const navigate = useNavigate();

  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch role for this user (so we know which form to show)
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get(`/auth/user-role/${userId}`); // you need an endpoint that returns { role }
        setRole(res.data.role);
      } catch (err) {
        console.error(err);
        message.error("Invalid or expired form link");
        navigate("/"); // redirect home if link is invalid
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId, navigate]);

  const onFinish = async (values) => {
    try {
      const res = await api.post(
        `/form/submit-form/${userId}/${token}`,
        values
      );
      message.success(res.data.message);
      setTimeout(() => navigate("/"), 2000);
    } catch (err) {
      console.error(err);
      message.error(
        err.response?.data?.message || "Server error, please try again"
      );
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Spin size="large" />
      </div>
    );
  }

  if (!role) return null;

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">
          {role === "member" ? "Member Registration Form" : "Organization Registration Form"}
        </h1>

        <Form layout="vertical" onFinish={onFinish}>
          {role === "member" ? (
            <>
              <Form.Item label="Full Name" name="fullName" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Country" name="country" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Profession" name="profession" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </>
          ) : (
            <>
              <Form.Item label="Organization Name" name="organizationName" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Country" name="country" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Sector" name="sector" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Contact Person" name="contactPerson" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
              <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </>
          )}

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Submit
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default FillForm;