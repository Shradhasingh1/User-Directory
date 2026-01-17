export default function UserCard({ name, email, company }) {
  return (
    <div className="user-card">
      <h2>{name}</h2>
            <p>Email: {email}</p>
            <p>Company Name: {company}</p>
    </div>
  );
}
