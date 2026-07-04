// import Layout from "../components/Layout";
// import "../styles/profile.css";

// function Profile() {
//   const user = JSON.parse(localStorage.getItem("user")) || {};

//   return (
//     <Layout>
//       <div className="profile-page">

//         <div className="header">
//           <h3>Account Settings</h3>
//         </div>

//         <div className="profile-section">

//           <div className="profile-image">
//             <img
//               src="https://i.pravatar.cc/100"
//               alt="Profile"
//             />
//             <div className="camera">📷</div>
//           </div>

//           <div className="profile-info">
//             <h4>{user.fullName || "Marry Doe"}</h4>
//             <p>{user.email || "marrydoe@gmail.com"}</p>
//           </div>

//         </div>

//         <div className="description">
//           <p>
//             Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
//             Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
//             Magna Aliquyam Erat, Sed Diam.
//           </p>
//         </div>

//       </div>
//     </Layout>
//   );
// }

// export default Profile;

import Layout from "../components/Layout";
import "../styles/profile.css";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  return (
    <Layout>
      <div className="profile-page">

        <div className="header">
          <h3>Account Settings</h3>
        </div>

        <div className="profile-section">

          <div className="profile-image">
            <img
              src="https://i.pravatar.cc/100"
              alt="Profile"
            />
            <div className="camera">📷</div>
          </div>

          <div className="profile-info">
            <h4>{user.fullName}</h4>
            <p>{user.email}</p>
          </div>

        </div>

        <div className="details">

          <p><strong>Phone:</strong> {user.phone}</p>

          <p><strong>Company:</strong> {user.company}</p>

          <p><strong>Agency:</strong> {user.agency}</p>

        </div>

        <div className="description">
          <p>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
            Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
            Magna Aliquyam Erat.
          </p>
        </div>

      </div>
    </Layout>
  );
}

export default Profile;