import React from 'react';

const UserCard = ({ user }) => {
  const { name, username, email, phone, website, company, address } = user;

  // DiceBear avatar (unique per username)
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(username)}.svg?options[mood][]=happy`;

  const fullAddress = `${address.street}, ${address.suite}, ${address.city}, ${address.zipcode}`;

  return (
    <div className="card">
      <div className="card-left">
        <div className="avatar-wrap">
          <img className="avatar" src={avatarUrl} alt={username} />
        </div>
      </div>

      <div className="card-right">
        <h2 className="name">{name}</h2>

        <p><strong>Email:</strong> {email}</p>
        <p><strong>Phone:</strong> {phone}</p>
        <p><strong>Company:</strong> {company?.name}</p>
        <p><strong>Website:</strong> {website}</p>
        <p><strong>Address:</strong> {fullAddress}</p>
      </div>
    </div>
  );
};

export default UserCard;
