import "./Header.css";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { KeyboardArrowDown } from "@mui/icons-material";

function Header (){
    return(
        <div className="header">
            <img src="/images/giphyLogo.png" alt="logo"/>
            <div className="menu">
                <div className="button-wrapper">
                    <h2>Reactions</h2>
                </div>
                <div className="button-wrapper">
                    <h2>Entertainment</h2>
                </div>
                <div className="button-wrapper">
                    <h2>Sports</h2>
                </div>
                <div className="button-wrapper">
                    <h2>Stickers</h2>
                </div>
                <div className="button-wrapper">
                    <h2>Artists</h2>
                </div>  
                <MoreVertIcon/>
            </div>
            <div className="button">
                <h2>Create</h2>
            </div>
            <div className="profile">
                <img src="/images/avatar.png" alt="avatar" />
                <h2>Ruslan</h2>
                <KeyboardArrowDown/>
            </div>
        </div>
    )
};

export default Header;