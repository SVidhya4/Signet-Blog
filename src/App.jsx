import { useEffect } from "react";
import "./App.css";
import { useDispatch } from "react-redux";
import {
  login,
  logout,
  setProfile,
  setProfileError,
  setProfileLoading,
} from "./features/auth/authSlice";
import { authService } from "./appwrite/auth";
import { userService } from "./appwrite/user";
import { useResolvedTheme } from "./hooks/useResolvedTheme";
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";

function App() {
  const dispatch = useDispatch();
  const theme = useResolvedTheme();
  const navigate = useNavigate();
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // useEffect(() => {
  //   authService
  //     .getCurrentUser()
  //     .then((userData) => {
  //       if (userData) {
  //         dispatch(login({ userData }));
  //         dispatch(setProfileLoading());

  //         return userService
  //           .ensureProfile({
  //             authUser: userData,
  //           })
  //           .then((profileData) => {
  //             dispatch(setProfile(profileData));
  //           })
  //           .catch((profileError) => {
  //             console.error("Profile setup failed:", profileError);

  //             dispatch(setProfileError());
  //             navigate("/complete-profile");
  //           });
  //       } else {
  //         dispatch(logout());
  //       }
  //     }).catch((error) => {
  //       console.error("Error fetching current user:", error);
  //       dispatch(logout());
  //     }
  //     ).finally(() => {
  //       console.log("Auth check completed", authStatus);
  //     });
  // }, [dispatch, navigate]);

  useEffect(() => {
    let isMounted = true;

  authService
    .getCurrentUser()
    .then((userData) => {
      if (!isMounted) return;

      if (userData) {
        dispatch(login({ userData }));
        dispatch(setProfileLoading());

        return userService
          .ensureProfile({ authUser: userData })
          .then((profileData) => {
            if (isMounted) dispatch(setProfile(profileData));
          })
          .catch((profileError) => {
            console.error("Profile setup failed:", profileError);
            if (isMounted) {
              dispatch(setProfileError());
              navigate("/complete-profile");
            }
          });
      } else {
        dispatch(logout());
      }
    })
    .catch(() => {
      if (isMounted) {
        dispatch(logout());
      }
    });

  return () => {
    isMounted = false;
  };
}, [dispatch, navigate]);

  return (
    <>
      <Outlet />
      <Toaster position="bottom-right" />
    </>
  );
}

export default App;
