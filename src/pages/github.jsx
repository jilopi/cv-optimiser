import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";

function Github() {
      const [user, setUser] = useState(null);
      useEffect(() => {
  fetch("https://api.github.com/users/github-john-doe")
    .then((response) => response.json())
    .then((data) => {
      setUser(data);
    });
}, []);
if (!user) {
  return <p className="text-center py-5">Chargement...</p>;
}
  return (
    <>
    
    <Helmet>
      <title>GitHub - John Doe</title>
      <meta
        name="description"
        content="Profil GitHub de John Doe."
      />
    </Helmet>

    <div className="container py-5 text-center">
      <h1>Github user</h1>

      <h2>{user.name}</h2>

      <img
        src={user.avatar_url}
        alt={user.name}
        width="250"
        className="img-fluid rounded-circle my-4"
      />

      <p>{user.bio}</p>

      <p><strong>Abonnés :</strong> {user.followers}</p>
      <p><strong>Abonnements :</strong> {user.following}</p>

      <p><strong>Créé le :</strong> {new Date(user.created_at).toLocaleString("fr-FR")}</p>
      <p><strong>Modifié le :</strong> {new Date(user.created_at).toLocaleString("fr-FR")}</p>

      <p>
        <strong>URL repositories :</strong>{" "}
        <a href={user.repos_url} target="_blank" rel="noreferrer">
          {user.repos_url}
        </a>
      </p>
    </div>
  </>
);
}

export default Github;