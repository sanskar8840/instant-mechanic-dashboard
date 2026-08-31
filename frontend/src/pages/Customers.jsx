import { useEffect, useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  IndianRupee,
  CalendarRange,
} from "lucide-react";

import { getCustomers } from "../services/api";
import { money } from "../utils/format";
import { Loading, ErrorState } from "../components/StateViews";

export default function Customers() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getCustomers();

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
          <h1>Customers</h1>
          <p>Customer activity and completed-service spend.</p>
        </div>

        <div className="count-chip">
          {data.length} customers
        </div>
      </div>

      <div className="card-grid">
        {data.map((customer) => (
          <article className="person-card" key={customer._id}>
            <div className="person-top">
              <div className="avatar customer">
                {customer.name
                  .split(" ")
                  .map((name) => name[0])
                  .slice(0, 2)
                  .join("")}
              </div>

              <div>
                <h3>{customer.name}</h3>

                <span className="muted">
                  Customer since{" "}
                  {new Date(customer.createdAt).toLocaleDateString("en-IN", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            <div className="person-meta">
              <span>
                <Mail size={16} />
                {customer.email}
              </span>

              <span>
                <Phone size={16} />
                {customer.phone}
              </span>

              <span>
                <MapPin size={16} />
                {customer.city}
              </span>
            </div>

            <div className="stat-row">
              <div>
                <b>
                  <CalendarRange size={16} />
                  {customer.bookings}
                </b>
                <span>Bookings</span>
              </div>

              <div>
                <b>
                  <IndianRupee size={16} />
                  {money(customer.spend).replace("₹", "")}
                </b>
                <span>Completed spend</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}