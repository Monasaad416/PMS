import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { imgURL, privateAxiosInstance } from "../../../Services/Axiosinstanc";
import { USERS_URLS } from "../../../Services/Urls";
import avatarImag from "../../../assets/profile.jpg"
import Loading from "../../Shared/Loading/Loading";


export interface ViewUserProps {
  handleClose: () => void;
  userId: number | null;
}

export interface IUser {
  id: number;
  userName: string;
  email: string;
  phoneNumber: string;
  imagePath: string;
  group: {
    id: number;
    name: string;
  };
}

export default function ViewUser({handleClose,userId}:ViewUserProps) {

 const[loading,setLoading] =  useState(true)
 const[userById,setUserById] =  useState<IUser | null>(null)


 const getUserById =async(id:number)=>{
  try {
        const response=  await privateAxiosInstance.get(USERS_URLS.GET_USER(id))
        console.log(response);
        setUserById(response?.data)
  }catch (error) {
    console.log(error);
    
  }finally{
    setLoading(false)
  }
   
  }

  useEffect(()=>{
    getUserById(userId as number)
  },[userId])
  
  return (
    <>
   <div
      className="modal show d-block" >
    
      <Modal.Dialog centered className="user-details-modal">
        <Modal.Header className="border-0">
          <Modal.Title className="fw-bold">User Details</Modal.Title>

          <button
            className="btn-close"
            onClick={handleClose}
          ></button>
        </Modal.Header>

        {loading ? (
          <Loading />
        ) : (
          <Modal.Body>
            <div className="text-center">

              <div className="position-relative mb-4">
                <img
                  className="user-avatar"
                  src={
                    userById?.imagePath
                      ? `${imgURL}${userById.imagePath}`
                      : avatarImag
                  }
                  alt="User"
                />
              </div>

              <h4 className="fw-bold mb-1">
                {userById?.userName}
              </h4>

              <p className="text-muted mb-4">
                {userById?.group?.name}
              </p>

              <div className="user-info-card">

                <div className="info-row">
                  <span>ID</span>
                  <strong>{userById?.id}</strong>
                </div>

                <div className="info-row">
                  <span>Email</span>
                  <strong>{userById?.email}</strong>
                </div>

                <div className="info-row">
                  <span>Phone</span>
                  <strong>{userById?.phoneNumber}</strong>
                </div>

                <div className="info-row">
                  <span>Role</span>
                  <span className="badge bg-primary">
                    {userById?.group?.name}
                  </span>
                </div>

              </div>
            </div>
          </Modal.Body>
        )}
      </Modal.Dialog>
    </div>



    </>
  )
}
