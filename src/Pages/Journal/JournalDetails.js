import React from "react";
import "../../Style/JournalDetails.css";
import { Link } from "react-router-dom";
import img1 from "../../Assets/4.jpg";

const JournalDetails = () => {
    return(
        <div className="journal-details-container p-5">

            {/* JOURNAL DETAILS */}
            <div className="row">
                <div className="col-3">
                    <img className="journal-image" src={img1} alt="journal-img"/>
                </div>

                <div className="col-9">
                    <h3 className="article-title">Article Title</h3>  
                    <p><br/>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.</p>
                    <div className="date">Volume 384, Issue 6693</div>
                    <div className="date"> Author Name</div>  
                    <div className="date">Publish Date: 13/06/2014</div>           
                    <Link className="btn btn-dark w-100" to ={""}>PDF</Link>
                </div> 
                

            </div>
            <h2  className=""><hr/>Abstract</h2>
                <p className="overview"><br/>An abstract is an outline/brief summary of your paper and your whole project. It should have an intro, body and conclusion. It is a well-developed paragraph, should be exact in wording, and must be understandable to a wide audience. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>

        </div>
    );
};

export default JournalDetails;