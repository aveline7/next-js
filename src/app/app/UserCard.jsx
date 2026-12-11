// Props arrive as one object.
//{ }  pulls out what we need
export default function UserCard({ name, email, avatar }) {
    return (
        <div className="card">
            <h2>{name}</h2>
            <p>{age}</p>
            </div>  
    );
}
