import {useState} from "react";
import {useData} from "../context/Datacontext.jsx";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function ProfileForm({profile, saveProfile}) {
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [university, setUniversity] = useState(profile.university);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaved(false);
    await saveProfile({name, email, university});
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Name</label>
        <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>

      <div className="mb-3">
        <label className="form-label">University</label>
        <input className="form-control" value={university} onChange={(e) => setUniversity(e.target.value)} />
      </div>

      <button type="submit" className="btn btn-primary">
        Save
      </button>

      {saved && <span className="ms-3 text-success">Saved!</span>}
    </form>
  );
}

export default function ProfilePage() {
  const {profile, loading, error, saveProfile} = useData();

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <h1 className="h3 mb-4">Profile</h1>
      <ProfileForm profile={profile} saveProfile={saveProfile} />
    </>
  );
}
