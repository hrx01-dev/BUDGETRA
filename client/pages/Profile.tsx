import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, Upload, Mail, Phone, MapPin, User, Shuffle } from "lucide-react";

const avatarSeeds = [
  "Felix", "Luna", "Marco", "Nova", "Phoenix", "Sage", "Storm", "Vex",
  "Bailey", "Cleo", "Dash", "Echo", "Falcon", "Glow", "Hunter", "Iris",
  "Jazz", "Kaya", "Leo", "Maya", "Onyx", "Parker", "Quest", "River",
  "Sky", "Teal", "Urban", "Vibe", "Wave", "Xero", "Yara", "Ziggy"
];

export default function Profile() {
  const navigate = useNavigate();
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("Jayam");
  const [lastName, setLastName] = useState("Srivastava");
  const [email, setEmail] = useState("jayam@university.edu");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [showAvatarSelector, setShowAvatarSelector] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    // In a real app, this would save to a backend
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border px-4 py-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white border border-border hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
            <p className="text-sm text-foreground/60">
              Manage your personal information
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <form onSubmit={handleSave} className="space-y-8">
          {/* Profile Photo Section */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Profile Photo
            </h2>

            <div className="flex flex-col gap-6">
              {/* Photo Preview */}
              <div className="flex flex-col sm:flex-row gap-8 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-32 h-32 rounded-2xl flex items-center justify-center text-white font-bold text-4xl mb-4 overflow-hidden border-4 border-primary/20">
                    {profilePhoto ? (
                      <img
                        src={profilePhoto}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                        J
                      </div>
                    )}
                  </div>
                  {isEditing && (
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                      <div className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full hover:shadow-lg transition-all">
                        <Upload className="w-4 h-4" />
                        <span className="text-sm font-medium">Upload Photo</span>
                      </div>
                    </label>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <p className="text-foreground/60 mb-4">
                    {isEditing
                      ? "Upload a custom photo or choose from preset avatars below"
                      : "Your profile photo"}
                  </p>
                  <p className="text-sm text-foreground/50">
                    Supported formats: JPG, PNG (Max 5MB)
                  </p>
                </div>
              </div>

              {/* Avatar Selector */}
              {isEditing && (
                <div className="border-t border-border pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-foreground">
                      Choose an Avatar
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAvatarSelector(!showAvatarSelector)}
                      className="flex items-center gap-2 px-3 py-1 text-sm bg-muted text-foreground rounded-full hover:bg-muted/80 transition-all"
                    >
                      <Shuffle className="w-4 h-4" />
                      {showAvatarSelector ? "Hide" : "Show"}
                    </button>
                  </div>

                  {showAvatarSelector && (
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
                      {avatarSeeds.map((seed) => {
                        const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
                        return (
                          <button
                            key={seed}
                            type="button"
                            onClick={() => setProfilePhoto(avatarUrl)}
                            className={`relative w-16 h-16 rounded-xl overflow-hidden border-3 transition-all hover:scale-110 ${
                              profilePhoto === avatarUrl
                                ? "border-primary shadow-lg"
                                : "border-border hover:border-primary/50"
                            }`}
                          >
                            <img
                              src={avatarUrl}
                              alt={`Avatar ${seed}`}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Personal Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* First Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  <User className="w-4 h-4 inline mr-2" />
                  First Name
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  <User className="w-4 h-4 inline mr-2" />
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Contact Information
            </h2>

            <div className="space-y-6">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={!isEditing}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="bg-white rounded-2xl border border-border p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              <MapPin className="w-5 h-5 inline mr-2" />
              Address
            </h2>

            <div className="space-y-6">
              {/* Street Address */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">
                  Street Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  disabled={!isEditing}
                  placeholder="123 Main Street"
                  className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                />
              </div>

              {/* City, State, Zip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={!isEditing}
                    placeholder="New York"
                    className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    State
                  </label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    disabled={!isEditing}
                    placeholder="NY"
                    className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    disabled={!isEditing}
                    placeholder="10001"
                    className="w-full px-4 py-3 border border-border rounded-xl bg-input focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            {!isEditing ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex-1 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full text-lg hover:shadow-lg transition-all duration-300"
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  type="submit"
                  className="flex-1 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full text-lg hover:shadow-lg transition-all duration-300"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-4 bg-muted text-foreground font-semibold rounded-full text-lg hover:bg-muted/80 transition-all duration-300"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
