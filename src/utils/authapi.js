import { makeRequest } from "./commonApi";

export const homeapi = async(formData,accessToken)=>{
    return makeRequest('/homedata','get',formData,accessToken);
}

export const showcartcount = async(formData,accessToken)=>{
    return makeRequest('/showcartcount','post',formData,accessToken);
}

export const notifydata = async(formData,accessToken)=>{
    return makeRequest('/shownotifycount','post',formData,accessToken);
}

export const chartvalues = async(formData,accessToken)=>{
    return makeRequest('/showchartvaluedata','get',{ studentid:formData },accessToken);
}

export const markread = async(formData,accessToken)=>{
    return makeRequest('/markread','post',{notifyid:formData},accessToken);
}

export const profiledt = async(formData,accessToken)=>{
    return makeRequest('/pdata','get',{ id: formData },accessToken);
}

export const changepass = async(formData,accessToken,tech)=>{
    return makeRequest('/reqpswlink','post',{ studentid: formData ,tech},accessToken);
}

//bookpage

export const getbookdet = async(formData,accessToken)=>{
    return makeRequest('/getbookdet','get',formData,accessToken);
}

export const datasuggestion = async(formData,accessToken)=>{
    return makeRequest('/datasuggestion','post',formData,accessToken);
}

export const addtocart = async(formData,accessToken)=>{
    return makeRequest('/addtocart','post',formData,accessToken);
}

export const addtofav = async(formData,accessToken)=>{
    return makeRequest('/addtofav','post',formData,accessToken);
}

export const issuerequest = async(formData,accessToken)=>{
    return makeRequest('/issuerequest','post',formData,accessToken);
}

export const delbookdata = async(formData,accessToken)=>{
    return makeRequest('/delbookdata','post',{id:formData},accessToken);
}

export const showbkdet = async(formData,accessToken)=>{
    return makeRequest('/showbookdetails','post',{id:formData},accessToken);
}

export const showbookmodel = async(formData,accessToken)=>{
    return makeRequest('/showbookmodel','post',{id:formData},accessToken);
}

export const allotbkdata = async(accessToken) =>{
    return makeRequest('/allotedbookdata','get',null,accessToken);
}

export const allotbookmodel = async(formData,accessToken)=>{
    return makeRequest('/reqbookdata','post',{id:formData},accessToken);
}

export const bookrequest = async(accessToken)=>{
    return makeRequest('/bookrequest','get',null,accessToken);
}

export const showreqbkmodel = async(formData,accessToken)=>{
    return makeRequest('/reqbookdetails','post',{req_id:formData},accessToken);
}

export const cancelbkreq = async(formData,accessToken,tech)=>{
    return makeRequest('/cancelreq', 'post', formData, accessToken);
}

export const approvebkreq = async(formData,accessToken,tech)=>{
    return makeRequest('/approvereq','post',formData,accessToken);
}


//book model
export const booksemopt = async(formData,accessToken)=>{
    return makeRequest('/booksemoptions','get',{id:formData},accessToken);
}

export const bookcatopt = async(formData,accessToken)=>{
    return makeRequest('/bookcatoptions','get',formData,accessToken);
}

export const bksuboptions = async(formData,accessToken)=>{
    return makeRequest('/booksuboptions','get',{catid:formData},accessToken);
}

export const upbkdata = async(formData,accessToken)=>{
    return makeRequest('/addbookdata','post',formData,accessToken,true);
}

//category page
export const catdata = async(accessToken) =>{
    return makeRequest('/categorydata','get',null,accessToken);
}

export const catmodel = async(formData,accessToken)=>{
    return makeRequest('/categorydet','post',{id:formData},accessToken);
}

export const delcatdata = async(formData,accessToken)=>{
    return makeRequest('/delcategorydata','post',{id:formData},accessToken);
}
//category model

export const upcatdata = async(formData,accessToken)=>{
    return makeRequest('/altercatdata','post',formData,accessToken);
}

//subject page
export const subjectdata = async(accessToken) =>{
    return makeRequest('/addsubject','get',null,accessToken);
}

export const submodel = async(formData,accessToken)=>{
    return makeRequest('/subjectmodel','post',{id:formData},accessToken);
}

export const delsubdata = async(formData,accessToken)=>{
    return makeRequest('/delsubjectdata','post',{id:formData},accessToken);
}
//subject model
export const upsubdata = async(formData,accessToken)=>{
    return makeRequest('/addsubdata','post',formData,accessToken);
}

//student model
export const geteid = async(formData,accessToken)=>{
    return makeRequest('/addstudentid','post',{id:formData},accessToken);
}

export const upstuddata = async(formData,accessToken)=>{
    return makeRequest('/addstudentdata','post',formData,accessToken);
}

//semester page
export const semesterdata = async(accessToken) =>{
    return makeRequest('/semesterdata','get',null,accessToken);
}

export const semestermodel = async(formData,accessToken)=>{
    return makeRequest('/addsemmodel','post',{id:formData},accessToken);
}

export const delsemdata = async(formData,accessToken)=>{
    return makeRequest('/delsemdata','post',{id:formData},accessToken);
}

//semester model
export const getSemester = async(formData,accessToken)=>{
    return makeRequest('/getsem','post',{id:formData},accessToken);
}

export const dynamicsemester = async(formData,accessToken)=>{
    return makeRequest('/adddynamicsem','post',{id:formData},accessToken);
}

export const upsemesterdata = async(formData,accessToken)=>{
    return makeRequest('/addsemdata','post',formData,accessToken);
}

//course page
export const Coursedata = async(accessToken) =>{
    return makeRequest('/courses','get',null,accessToken);
}

export const Coursemodel = async(formData,accessToken)=>{
    return makeRequest('/coursemodel','post',{id:formData},accessToken);
}

export const delcoursedata = async(formData,accessToken)=>{
    return makeRequest('/delcoursedata','post',{id:formData},accessToken);
}

//course model
export const upCoursedata = async(formData,accessToken)=>{
    return makeRequest('/addcoursedata','post',formData,accessToken);
}

//cart page
export const getcartdata = async(formData,accessToken)=>{
    return makeRequest('/viewcartpage','get',{id:formData},accessToken);
}

export const favbkdata = async(formData,accessToken)=>{
    return makeRequest('/addtofav','post',formData,accessToken);
}

export const bkdet = async(formData,accessToken)=>{
    return makeRequest('/showbookdetails','get',{id:formData},accessToken);
}

export const issreq = async(formData,accessToken,tech)=>{
    const senddata ={
        ...formData,
        tech
    }
    return makeRequest('/issuerequest','post',senddata,accessToken);
}

export const delfromcart = async(formData,accessToken)=>{
    return makeRequest('/deletefromcart','post',formData,accessToken);
}

//favourite page
export const getfavdata = async(formData,accessToken)=>{
    return makeRequest('/favbkpage','get',{id:formData},accessToken);
}

export const removefavbk = async(formData,accessToken)=>{
    return makeRequest('/removefromfav','post',formData,accessToken);
}

//issuebook page
export const returnbk = async(formData,accessToken) =>{
    return makeRequest('/returnbook','post',{req_id:formData},accessToken);
}

//this one function

export const getissuebkdata = async(formData,accessToken,tech)=>{
    return makeRequest('/issuedbook','get',{uid:formData,tech},accessToken);
}

export const issuesuggestions = async(formData,accessToken) =>{
    return makeRequest('/studentbk','post',formData,accessToken);
}
//staff page
export const getstaffdata = async(accessToken)=>{
    return makeRequest('/viewstaffdet','get',null,accessToken);
}

export const getStaffmodel = async(formData,accessToken)=>{
    return makeRequest('/addstaffmodel','post',{id:formData},accessToken);
}

export const delstaffdata = async(formData,accessToken)=>{
    return makeRequest('/delstfdata','post',{id:formData},accessToken);
}

export const upstaffdata = async(formData,accessToken)=>{
    return makeRequest('/addstaffdata','post',formData,accessToken);
}

//student page
export const getstudentmodel = async(formData,accessToken)=>{
    return makeRequest('/addstudentmodel','post',{id:formData},accessToken);
}

export const getstudentdata = async(accessToken)=>{
    return makeRequest('/getstudentdet','get',null,accessToken);
}

export const delstuddata = async(formData,accessToken)=>{
    return makeRequest('/delstudata','post',{id:formData},accessToken);
}

//notofication page
export const delnotify = async(formData,accessToken)=>{
    return makeRequest('/deletenotif','post',{id:formData},accessToken);
}

export const notifcount = async(formData,accessToken)=>{
    return makeRequest('/shownotifycount','post',formData,accessToken);
}

export const reqwithdraw = async(formData,accessToken)=>{
    return makeRequest('/withdrawreq','post',formData,accessToken);
}

export const reqdata = async(formData,accessToken)=>{
    return makeRequest('/stdbkrequest','get',{id:formData},accessToken);
}

//profile update
export const upprofile = async(formData,accessToken,)=>{
    return makeRequest('/myprofile','post',formData,accessToken,true);
}
