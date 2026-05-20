import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import api from "../services/api";

const Profile = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    memberSince: "",
    profilePic: "",
    type: "", // 'user', 'company', 'super-admin'
    diasporaInfo: "",
    companyInfo: ""
  });

  const [tempUser, setTempUser] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authCode, setAuthCode] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await api.get("/auth/me", { withCredentials: true });
        setUser(data.user);
        setTempUser({
          name: data.user.name,
          email: data.user.email,
          profilePic: data.user.profilePic,
          diasporaInfo: data.user?.diasporaInfo || "",
          companyInfo: data.user?.companyInfo || ""
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  const handleChange = () => setIsEditing(true);

  // Update tempUser and preview image instantly
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;
    setFile(selectedFile);

    // Create local preview URL
    const previewURL = URL.createObjectURL(selectedFile);
    setTempUser({ ...tempUser, profilePic: previewURL });
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("name", tempUser.name);
      if (file) formData.append("profilePic", file);
      if (user.type === "user") formData.append("diasporaInfo", tempUser.diasporaInfo);
      if (user.type === "company") formData.append("companyInfo", tempUser.companyInfo);

      await api.put("/auth/update-profile", formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });


      setShowAuth(true);
      setMessage("An authentication code has been sent to your email.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to send authentication code.");
    }
  };

  const handleVerifyCode = async () => {
    try {
      const formData = new FormData();
      formData.append("name", tempUser.name);
      formData.append("email", tempUser.email);
      formData.append("diasporaInfo", tempUser.diasporaInfo || "");
      formData.append("companyInfo", tempUser.companyInfo || "");
      formData.append("code", authCode);
      if (file) formData.append("profilePic", file);

      const res = await api.post("/auth/verify-update-code", formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (res.data.success) {
        setUser({ ...user, ...tempUser });
        setIsEditing(false);
        setShowAuth(false);
        setMessage("Profile updated successfully!");
      } else {
        setMessage("Invalid authentication code. Changes not saved.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Server error. Please try again.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTempUser({ ...tempUser, [name]: value });
  };

  return (
    <div className="bg-background min-h-screen">
      <Header />
      <section className="pt-32 pb-6 text-center bg-primary text-white">
        <h1 className="text-4xl font-bold">My Profile</h1>
        <p className="mt-2 text-lg">View and manage your diaspora information</p>
      </section>

      <section className="px-6 md:px-20 py-8">
        <div className="bg-white rounded-lg shadow-md flex flex-col md:flex-row items-center gap-6 p-6 relative">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-lg">
            <img src={tempUser.profilePic} alt="Profile" className="w-full h-full object-cover" />
          </div>

          <div className="text-center md:text-left flex-1">
            {isEditing ? (
              <>
                <input
                  type="text"
                  name="name"
                  value={tempUser.name}
                  onChange={handleInputChange}
                  className="border rounded px-2 py-1 mb-2 w-full"
                />
                <input
                  type="email"
                  name="email"
                  value={tempUser.email}
                  onChange={handleInputChange}
                  className="border rounded px-2 py-1 mb-2 w-full"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="border rounded px-2 py-1 mb-2 w-full"
                />
                {user.type === "user" && (
                  <input
                    type="text"
                    name="diasporaInfo"
                    value={tempUser.diasporaInfo}
                    onChange={handleInputChange}
                    className="border rounded px-2 py-1 mb-2 w-full"
                    placeholder="Diaspora Info"
                  />
                )}
                {user.type === "company" && (
                  <input
                    type="text"
                    name="companyInfo"
                    value={tempUser.companyInfo}
                    onChange={handleInputChange}
                    className="border rounded px-2 py-1 mb-2 w-full"
                    placeholder="Company Info"
                  />
                )}
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
                <p className="text-gray-600 mb-1">{user.email}</p>
                <p className="text-gray-600 mb-1">Member since: {user.memberSince}</p>
                {user.type === "user" && <p className="text-gray-600">Diaspora Info: {user.diasporaInfo}</p>}
                {user.type === "company" && <p className="text-gray-600">Company Info: {user.companyInfo}</p>}
              </>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-2 mt-4 md:mt-0">
            {!showAuth && (
              <button
                onClick={handleChange}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Change
              </button>
            )}
            {isEditing && !showAuth && (
              <button
                onClick={handleSave}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Save
              </button>
            )}
          </div>
        </div>

        {showAuth && (
          <div className="mt-4 text-center">
            <p className="mb-2 text-gray-700">{message}</p>
            <input
              type="text"
              placeholder="Enter authentication code"
              value={authCode}
              onChange={(e) => setAuthCode(e.target.value)}
              className="border px-3 py-1 rounded mb-2"
            />
            <br />
            <button
              onClick={handleVerifyCode}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Verify & Save
            </button>
          </div>
        )}

        {message && !showAuth && <p className="mt-2 text-center text-red-600">{message}</p>}
      </section>
    </div>
  );
};

export default Profile;
