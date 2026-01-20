import type { User } from "../../types";

interface UserDataProps {
    user: User;
}

export function UserData({ user }: UserDataProps) {
    const [firstName, lastName] = user.name.split(" ", 2);

    return (
        <div className="my-data">
            <div className="my-data-title">MOJE DANE</div>
            <div className="my-data-info">IMIĘ: {firstName}</div>
            <div className="my-data-info">NAZWISKO: {lastName}</div>
            <div className="my-data-info">HASŁO: *******</div>
            <div className="my-data-info">EMAIL: {user.email}</div>
            <div className="my-data-info">NUMER TELEFONU: {user.phoneNumber}</div>
            {/*
             <div className="my-data-change">
                <Link to={`/change-user-data?id=${user.id}`}>Zmień dane</Link>
             </div>
             */}
        </div>
    );
}
