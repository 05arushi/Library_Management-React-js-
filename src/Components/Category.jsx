import React,{useState,useEffect} from 'react';
import { Tooltip, OverlayTrigger, Button } from 'react-bootstrap';
import axios from 'axios';
import CategoryModel from './CategoryModel';
import { useSelector } from 'react-redux';
import {catdata,catmodel,delcatdata} from '../utils/authapi';

function Category() {

  useEffect(() => {
      document.title = "Category - Library Management System";
    }, []);

    const [categorydata,setcategorydata] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [catdetails, setcatDetails] =useState([]);
    const [catdelete, setdelstatus] = useState(false);
    const token = useSelector(state =>state.auth.token);
 
    const closeModal = () => setIsModalOpen(false);

    const fetchData = async (token) => {
        try {
          const res = await catdata(token);
          if (res.data && Array.isArray(res.data)) {
            setcategorydata(res.data); 
          } else {
            console.error("Expected an array in response, but got:", res.data);
            setcategorydata([]); 
          }
          console.log(typeof(res.data));
        } catch (error) {
          console.error(error);
        }
      };
    
      useEffect(() => {
        fetchData (token);
      },[isModalOpen,catdelete]);

      const getModel = async(id,token)=>{
        try{
            const res = await catmodel(id,token);
            console.log(res);
            setcatDetails(res.data);
            setIsModalOpen(true);
        }catch(error){
            console.error(error);
        }
      }

      const deletecategory = async(id,token)=>{
        try{
            const res = await delcatdata(id,token);
            setdelstatus(true);
        }catch(error){
            console.error(error);
        }
      }
      
  return (
    <>
        <div className="row">
               <div className="col-lg-12">
                  <div className="pageTitle">
                     <h2>
                        <div className="TitleIcon">
                           <i className="material-icons">article</i>
                        </div>
                        <span>All Categories</span>
                     </h2>
                  </div>
               </div>
        </div>

        <div className="row">
            <div className="col-lg-12">
                <div className="card">
                <div className="card-header">
                    <h6>
                    Category List 
                    <OverlayTrigger
                        placement="top"
                        overlay={
                            <Tooltip id="tooltip-help">
                                Displays categories to which a Book belongs. Update status and edit categories of the books.
                            </Tooltip>
                        }>
                        <i className="material-icons custom-tooltip">help</i>
                    </OverlayTrigger>
                    </h6>
                    <div className="btn-box rightItems">
                    <button 
                        type="button" 
                        className="btn btn-primary" 
                        onClick={() => getModel(0,token)}>
                        <i className="material-icons">add</i>
                        Add New
                    </button>
                    </div>
                </div>

                <div className="card-body">
                    <div className="row">
                    <div className="col-lg-12">
                        <div className="table-responsive table-verticalScrolled">
                        <table className="table table-bordered">
                            <thead>
                            <tr>
                                <th>Category</th>
                                <th>Category Abbreviation</th>
                                <th className="text-end">Actions</th>
                            </tr>
                            </thead>

                            <tbody>
                            {categorydata.map((cat) => (
                                <tr key={cat.id}>
                                <td>{cat.catname}</td>
                                <td>{cat.catabb}</td>
                                <td>
                                    <div className="action-btns">
                                    <button 
                                        type="button" 
                                        className="btn btn-sm iconBtn btn-primary" 
                                        onClick={() => getModel(cat.id,token)}>
                                        <i className="material-icons">edit</i>
                                    </button>

                                    <button 
                                        type="button" 
                                        className="btn btn-sm iconBtn btn-danger" 
                                        onClick={() => deletecategory(cat.id,token)}>
                                        <i className="material-icons">delete</i>
                                    </button>
                                    </div>
                                </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        </div>
                    </div>
                    </div>
                    </div>
                    </div>
                </div>
        </div>

        {isModalOpen && (
        <CategoryModel 
          isOpen={isModalOpen} 
          closeModal={closeModal} 
          catdetails={catdetails} 
        />
      )}
    </>
  )
}

export default Category