import { useEffect, useState } from "react";
import { MapPin, Star, Wrench, Phone } from "lucide-react";
import { getMechanics } from "../services/api";
import { Loading, ErrorState } from "../components/StateViews";

export default function Mechanics() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getMechanics();

      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={load} />;
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Mechanics</h1>
          <p>Availability, performance and latest assignments.</p>
        </div>

        <div className="count-chip">
          {data.length} mechanics
        </div>
      </div>

      <div className="card-grid">
        {data.map((mechanic) => (
          <article className="person-card" key={mechanic._id}>
            <div className="person-top">
              <div className="avatar">
                {mechanic.name
                  .split(" ")
                  .map((name) => name[0])
                  .slice(0, 2)
                  .join("")}
              </div>

              <div>
                <h3>{mechanic.name}</h3>

                <span
                  className={`availability ${mechanic.status.toLowerCase()}`}
                >
                  <i />
                  {mechanic.status}
                </span>
              </div>
            </div>

            <div className="person-meta">
              <span>
                <Wrench size={16} />
                {mechanic.speciality}
              </span>

              <span>
                <MapPin size={16} />
                {mechanic.city}
              </span>

              <span>
                <Phone size={16} />
                {mechanic.phone}
              </span>
            </div>

            <div className="stat-row">
              <div>
                <b>{mechanic.jobsCompleted}</b>
                <span>Jobs completed</span>
              </div>

              <div>
                <b>
                  <Star size={15} fill="currentColor" />
                  {mechanic.rating}
                </b>
                <span>Rating</span>
              </div>
            </div>

            <div className="last-job">
              <span>Current / last booking</span>

              <b>
                {mechanic.currentOrLastBooking?.bookingId || "No booking"}
              </b>

              <small>
                {mechanic.currentOrLastBooking?.service || "—"}
                {" · "}
                {mechanic.currentOrLastBooking?.status || "—"}
              </small>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}