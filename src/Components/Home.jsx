import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import * as am5 from "@amcharts/amcharts5";
import * as am5percent from "@amcharts/amcharts5/percent";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import { homeapi, chartvalues } from '../utils/authapi';
import { useSelector } from 'react-redux';

function Home() {

    useEffect(() => {
    document.title = "Dashboard - Library Management System";
  }, []);

  const udata = useSelector(state => state.auth.userProfile);
  //console.log(udata);
  const urole = useSelector(state => state.auth?.userProfile?.position);
  const uid = useSelector(state => state.auth?.userProfile?.id);
  const token = useSelector(state => state.auth.token);

  const formdata = {
    urole, uid
  }

  const [userdata, Setuserdata] = useState([]);

  //to display the pie chart

  const chartRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (urole !== 'Admin' && urole !== 'Librarian') {
      let root = am5.Root.new(chartRef.current);
      root.setThemes([am5themes_Animated.new(root)]);

      const chart = root.container.children.push(
        am5percent.PieChart.new(root, {
          endAngle: 270,
          layout: root.verticalLayout,
          innerRadius: am5.percent(60),
        })
      );

      const series = chart.series.push(
        am5percent.PieSeries.new(root, {
          valueField: "value",
          categoryField: "category",
          endAngle: 270,
        })
      );

      series.set("colors", am5.ColorSet.new(root, {
        colors: [
          am5.color(0x4c89ff),
          am5.color(0x1ab7a0),
          am5.color(0xfc3737),
        ],
      }));

      series.slices.template.setAll({
        strokeWidth: 2,
        stroke: am5.color(0xffffff),
        cornerRadius: 10,
        shadowOpacity: 0.1,
        shadowOffsetX: 2,
        shadowOffsetY: 2,
        shadowColor: am5.color(0x000000),
      });

      series.states.create("hidden", {
        endAngle: -90,
      });

      (async () => {
        try {
          const res = await chartvalues(uid, token);
          const { borrowbk, returnbk, cancelbk } = res.data;
          setLoading(false);

          if (borrowbk || returnbk || cancelbk) {
            series.data.setAll([
              { category: "Borrowed books", value: borrowbk },
              { category: "Returned Books", value: returnbk },
              { category: "Cancelled Requests", value: cancelbk },
            ]);
          } else {
            series.data.setAll([{ category: "No Data", value: 1 }]);
          }

          const legend = chart.children.push(am5.Legend.new(root, {
            centerX: am5.percent(50),
            x: am5.percent(50),
            marginTop: 15,
            marginBottom: 15,
          }));

          legend.data.setAll(series.dataItems);
          series.appear(1000, 100);

        } catch (err) {
          setLoading(false);
          console.error("Chart fetch error:", err);
        }
      })();

      return () => {
        root.dispose();
      };
    }
  }, [urole, uid, token]);


  const fetchdata = async (formdata, token) => {
    try {
      const res = await homeapi(formdata, token);
      console.log("homedata is:", res.data);
      Setuserdata(res.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchdata(formdata, token);
  }, []);


  return (
    <>
      {(urole == 'Admin' || urole == 'Librarian') ? (
        <>

          <div className="row">
            <div className="col-lg-12">
              <div className="container mt-5">
                <div className="dashboard-card p-4">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      {/* <p>{today}</p> */}
                      <h2>
                        Welcome, <span className="fw-bold">{userdata?.name}</span> <span className="emoji">👋</span>
                      </h2>
                      <p>Catch Up on Everything Happening in Your Library!</p>
                    </div>
                    <div className="col-md-4 text-center">
                      <img src="/img/cardimg.png" className="img-fluid" alt="Illustration" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cards */}
          <div className="row">
            <div className="col-lg-12">
              <div className="container mt-5 cards-row">
                <div className="custom-card">
                  <div>
                    <h3>{userdata?.totalstu}</h3>
                    <p className="mb-0" style={{ fontSize: '17px' }}>Total Students</p>
                  </div>
                  <div className="icon-circle">
                    <i className="material-icons">person</i>
                  </div>
                </div>

                <div className="custom-card">
                  <div>
                    <h3>{userdata?.totalbk}</h3>
                    <p className="mb-0" style={{ fontSize: '17px' }}>Total Books</p>
                  </div>
                  <div className="icon-circle">
                    <i className="material-icons" style={{ fontSize: '17px' }}>library_books</i>
                  </div>
                </div>

                <div className="custom-card">
                  <div>
                    <h3>{userdata?.issbooks}</h3>
                    <p className="mb-0">Issued books</p>
                  </div>
                  <div className="icon-circle">
                    <i className="material-icons">book</i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Overdue Book List Table */}
          <div className="row">
            <div className="col-lg-12">
              <div className="container mt-5">
                <div className="dashboard-card p-4">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <h4>Overdue BookLists</h4>
                    </div>

                    <div className="table-responsive table-verticalScrolled">
                      <table className="table table-bordered">
                        <thead>
                          <tr>
                            <th>Enrollment ID</th>
                            <th>Student Name</th>
                            <th>Bookname</th>
                            <th>OverDue By</th>
                            <th>Status</th>
                            <th>Fine</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(!userdata?.overdue || userdata.overdue.length === 0) ? (
                            <tr>
                              <td colSpan="6" style={{ textAlign: 'center' }}>NO Overdue books</td>
                            </tr>
                          ) : (
                            userdata.overdue.map((data, index) => (
                              <tr key={index}>
                                <td>{data.enrollid}</td>
                                <td>{data.fname}.{data.lname}</td>
                                <td>{data.bookname}</td>
                                <td>{data.dueby}</td>
                                <td>{data.status}</td>
                                <td>{data.fine}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="row">
            <div className="col-lg-12">
              <div className="container mt-5">
                <div className="dashboard-card p-4">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <p>{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                      <h2>
                        Welcome, <span className="fw-bold">{userdata?.first_name} {userdata?.last_name}</span>
                        <span className="emoji">👋</span>
                      </h2>
                      {urole === 'student' ? (
                        <h4><b>Enrollment Id: </b>{userdata?.enrollment_id}</h4>
                      ) : (
                        <h4><b>Username: </b>{userdata?.username}</h4>
                      )}
                      <p>Catch Up on Everything Happening in Your Library!</p>
                    </div>
                    <div className="col-md-4 text-center">
                      <img src="/img/cardimg.png" className="img-fluid" alt="Illustration" />
                    </div>
                  </div>

                  {urole === 'student' && (
                    <div className="row mt-3">
                      <div className="col-md-3">
                        <div className="stats-card">
                          <p>Course</p>
                          <span>{userdata?.course} ({userdata?.cabb})</span>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="stats-card">
                          <p>Issued Books (Active)</p>
                          <span style={{ color: 'green' }}>{userdata?.issbooks}</span>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="stats-card">
                          <p>Pending Requests</p>
                          <span>{userdata?.pendingreq} ⏳</span>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="stats-card">
                          <p>Fine Generated</p>
                          <span style={{ color: 'red' }}>{userdata?.total_fine} 💸</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-6">
              <div className="container mt-5">
                <div className="dashboard-card p-4">
                  <div className="col-md" style={{ height: '500px' }}>
                    <h2><span className="emoji">📌</span>Library Rules</h2><br />
                    <ul>
                      <li><b>📍Late Return Fine</b><br /><br />A fine of 5 rupees per day will be charged for late book returns.</li><br />
                      <li><b>📍Book Borrowing Limit</b><br /><br />Each student can borrow a maximum of 2 copies of the same book.</li><br />
                      <li><b>📍Renewal Policy</b><br /><br />Books can be renewed online if outstanding dues are cleared before issuing new books.</li><br />
                      <li><b>📍Account Suspension</b><br /><br />Unpaid fines will result in a suspension of borrowing privileges.</li><br />
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="container mt-5">
                <div className="dashboard-card p-4">
                  <div className="col-md" style={{ height: '500px' }}>
                    <div id="chartdiv" ref={chartRef} style={{ width: '100%', height: '100%' }}>
                      {/* Assuming this is rendered by some JS chart library elsewhere */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </>
      )}

    </>
  )
}

export default Home