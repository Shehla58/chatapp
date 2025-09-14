import React, {useState, useEffect} from "react";
import styled from "styled-components";
import Logo from "../assets/logo.svg";

export default  function Contacts({contacts, changechat}) {
    const [currentUserName, setCurrentUserName] = useState(undefined);
    const [currentUserImage, setCurrentUserImage]  = useState(undefined);
    const [currentSelected, setCurrentSelected] = useState(undefined);
    useEffect(async () => {
        const data = await JSON.parse(
            localStorage.getItem(process.env.REACT_APP_LOCALHOST_KEY)

        );
        setCurrentUserName(data.username);
        setCurrentUserImage(data.avatarImage);
    }, []);
    const changeCurrentChat = (index, contact) => {
        setCurrentSelected(index);
        changechat(contact);
    };

    return (
        <>
        {currentUserImage && currentUserImage && (
            <Container>
                <div className="brand">
                    <img src={Logo} alt="logo" />
                    <h3>snappy</h3>
                </div>
                <div className="contacts">
                    {contacts.map((contact, index) => {
                        <div key={contact._id}>
                            
                    })}
                </div>
            </Container>
        )}
        </>
    )
}