import socket from './socket';
import axios from 'axios';
import { store } from '../redux/store';

const insertreq = async (libid, studid) => {
  try {
    //this is the route of the node js file
    const response = await axios.post("http://localhost:5000/api/chatreq", {
      student_id: studid,
      Librarian_id: libid,
      isaccepted: 0,
      isdecline: 0
    });
    const data = response.data.success;
    console.log("insert finction data is:", data);
    return data;
  } catch (error) {
    console.error("Error fetching support options:", error);
    return error;
  }
}

const chatFlow = () => ({
  start: {
    message: "Hello, I am Biblio 👋! I am here to help you..",
    transition: { duration: 1000 },
    path: "show_options"
  },
  show_options: {
    message: "Things you can check out to get started:",
    chatDisabled: true,
    options: ['Library Information', 'Books Information', 'Fines & Payments', 'Account Support', 'Support'],
    path: "process_options"
  },
  prompt_again: {
    message: "Do you need any other help?",
    chatDisabled: true,
    options: ['Library Information', 'Books Information', 'Fines & Payments', 'Account Support', 'Support'],
    path: "process_options"
  },
  process_options: {
    transition: { duration: 0 },
    chatDisabled: true,
    path: async (params) => {
      switch (params.userInput) {
        case "Library Information":
          return "lib_options";
        case "Books Information":
          return "book_options"
        case "Fines & Payments":
          return "pay_options"
        case "Account Support":
          return "acc_options";
        case "Support":
          return "sup_options";
        default:
          return "unknown_input";
      }
    },
  },
  //support
  sup_options: {
    chatDisabled: true,
    message: async (params) => {
      await params.simulateStreamMessage("Choose one to start a conversation.");
      return null;
    },
    options: async () => {
      try {
        const response = await axios.get("/api/api/getallLibrarian");
        const data = response.data;

        console.log(data, 'data')
        const options = data.map((lib) => `${lib.first_name} ${lib.last_name}`);
        console.log("options are:", options);
        return options.length > 0 ? options : ["Try again later"];
      } catch (error) {
        console.error("Error fetching support options:", error);
        return ["Try again later"];
      }

    },
    path: "processchat"
  },
  processchat: {
    transition: { duration: 0 },
    chatDisabled: true,
    path: async (params) => {
      switch (params.userInput) {
        case "Try again later":
          return "show_options";
        default:
          console.log("the params input is ", params.userInput);

          await params.simulateStreamMessage("Connecting.... Please waittt");
          //api call for the connection
          try {
            const response = await axios.get("/api/api/getallLibrarian");
            const data = response.data;

            const filtered = data.filter((lib) => {
              const fullName = `${lib.first_name} ${lib.last_name}`;
              return fullName.includes(params.userInput);
            });

            const librarianId = filtered[0]?.id;
            const studentId = store.getState().auth.userProfile.id;

            if (!librarianId || !studentId) {
              await params.simulateStreamMessage("Librarian or student ID is missing.");
              return "show_options";
            }

            const inreq = await insertreq(librarianId, studentId);
            console.log(" request for chat inserted in the chatflowww:", inreq);
            if (!inreq) {
              return "sup_options";
            }

            await params.simulateStreamMessage("Please wait..... 🕒");

            let attempt = 0;
            const maxAttempts = 10;

            while (attempt < maxAttempts) {
             
              const statusRes = await axios.get("http://localhost:5000/api/reqstatus", {
                params: {
                  student_id: studentId,
                  Librarian_id: librarianId
                }
              });

              const status = statusRes.data;
              console.log("attempt =", attempt, "status", status);

              if (status.isaccepted === 1 && status.isdecline === 0) {
                await params.simulateStreamMessage("You're now connected! ✅");
                return "unknown_input";
              } else if (status.isdecline === 1) {
                await params.simulateStreamMessage("Request declined ❌");
                return "show_options";
              }

              // Wait before next poll
              await new Promise(resolve => setTimeout(resolve, 3000));
              attempt++;
            }

            await params.simulateStreamMessage("No response from librarian. Try again later.");
            return "show_options";

          } catch (err) {
            console.error("Error during processchat:", err);
            await params.simulateStreamMessage("An error occurred while connecting.");
            return "show_options";
          }
      }
    },
  },
  unknown_input: {
    path: "end",
    message: "Your chat started view the message section"
  },
  //account options
  acc_options: {
    message: "lets,Dig in,What exactly you wanna know?",
    chatDisabled: true,
    options: ['Reset Password', 'Update Profile Details'],
    path: "process_acc"
  },
  process_acc: {
    transition: { duration: 0 },
    chatDisabled: true,
    path: async (params) => {
      switch (params.userInput) {
        case "Reset Password":
          return "re_pass";
        case "Update Profile Details":
          return "up_profile";
        default:
          return "unknown_input";
      }
    },
  },
  re_pass: {
    message: "Click on “Forgot Password” on the login page and follow the instructions. You’ll receive a reset link via email.",
    path: "repeat"
  },
  up_profile: {
    message: "If there's an error in your personal details (like your name, email, or address), please contact the librarian directly. You can visit the library help desk or reach out via our support email or phone number. Our staff will verify your identity and make the necessary updates for you.",
    path: "repeat"
  },
  //pay_options
  pay_options: {
    message: "lets,Dig in,What exactly you wanna know?",
    chatDisabled: true,
    options: ['Late Fine', 'Fine Payment'],
    path: "process_pay"
  },
  process_pay: {
    transition: { duration: 0 },
    chatDisabled: true,
    path: async (params) => {
      switch (params.userInput) {
        case "Late Fine":
          return "late_fine";
        case "Fine Payment":
          return "pay_fine";
        default:
          return "unknown_input";
      }
    },
  },
  late_fine: {
    message: "Late returns are charged a fee of Rs.5 per day.",
    path: "repeat"
  },
  pay_fine: {
    message: "You can pay your fine using Google Pay. Once the payment is made, take a screenshot of the transaction and email it to the library at library@gmail.com. Your fine will be verified and cleared by the librarian shortly after.",
    path: "repeat"
  },
  //book options
  book_options: {
    message: "lets,Dig in,What exactly you wanna know?",
    chatDisabled: true,
    options: ['Book availability', 'Borrowing duration', 'Return Book', 'Request Withdrawal', 'Format of book'],
    path: "process_book"
  },
  process_book: {
    transition: { duration: 0 },
    chatDisabled: true,
    path: async (params) => {
      switch (params.userInput) {
        case "Book availability":
          return "bl_avl";
        case "Borrowing duration":
          return "bk_duration";
        case "Return Book":
          return "bk_return";
        case "Request Withdrawal":
          return "bk_withdrawal";
        case "Format of book":
          return "bk_format";
        default:
          return "unknown_input";
      }
    },
  },
  bl_avl: {
    message: "You can search by title, author, or publisher name.The books avaliable will be displayed and quantity will be displayed on the top right corner",
    path: "repeat"
  },
  bk_duration: {
    message: "Most books can be borrowed for 15 days. Renewals are possible unless the book is reserved by another user.",
    path: "repeat"
  },
  bk_return: {
    message: "Late returns are charged a fee of Rs.5 per day. Please return books on time to avoid charges.",
    path: "repeat"
  },
  bk_withdrawal: {
    message: "To return a book, go to the 'Issued Books' section in your library account. Find the book you want to return and click the 'Return' button next to it. Once submitted, the return will be processed and the book will be marked as returned in the system.",
    path: "repeat"
  },
  bk_format: {
    message: "We offer a selection of eBooks through our digital lending platform. You need a valid library user to access them.",
    path: "repeat"
  },
  //book options
  lib_options: {
    message: "lets, Dig in ,What do you wanna know?",
    chatDisabled: true,
    options: ['Working Hours', 'Others'],
    path: "process_lib"
  },
  process_lib: {
    transition: { duration: 0 },
    chatDisabled: true,
    path: async (params) => {
      switch (params.userInput) {
        case "Working Hours":
          return "lib_working_hours";
        case "Others":
          return "lib_others";
        default:
          return "unknown_input";
      }
    },
  }, lib_working_hours: {
    message:
      "The library is open Monday to Friday from 9 AM to 6 PM, and Saturday from 10 AM to 4 PM. We're closed on Sundays and public holidays.",
    path: "repeat",
  },
  lib_others: {
    message:
      "You can contact a librarian during working hours or email library@gmail.com.",
    path: "repeat",
  },
  repeat: {
    transition: { duration: 0 },
    path: "unknown_input",
    //path: "prompt_again"
  },
  end: {
    message: "Happy to help you!",
    customComponent: true,
    path: "start",
    options: ["New Application"],
    chatDisabled: true,
  },
});

export default chatFlow;

