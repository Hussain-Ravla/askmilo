export const footerStyles = {
  wrapper: {
    backgroundColor: "#0B0B0B",
    paddingTop: "32px",
    paddingBottom: "16px",
  },

  container: {
    width: "1184px",
    marginLeft: "60px",
  },

  logo: {
    color: "#B6D433",
    fontWeight: 700,
    fontSize: "18px",
    marginBottom: "8px",
  },

  text: {
    color: "#D0D0D0",
    fontSize: "13px",
    lineHeight: "18px",
    marginBottom: "12px",
  },

  heading: {
    color: "#B6D433",
    fontSize: "14px",
    fontWeight: 600,
    marginBottom: "10px",
  },

  link: {
    color: "#D0D0D0",
    fontSize: "13px",
    marginBottom: "6px",
    cursor: "pointer",
    "&:hover": {
      color: "#B6D433",
    },
  },

  socials: {
    display: "flex",
    gap: "8px",
    marginTop: "8px",
  },

  icon: {
    backgroundColor: "#B6D433",
    width: "28px",
    height: "28px",
    "& svg": {
      color: "#000",
      fontSize: "16px",
    },
    "&:hover": {
      backgroundColor: "#9DBA2B",
    },
  },

  copy: {
    textAlign: "center",
    color: "#9A9A9A",
    fontSize: "12px",
    marginTop: "20px",
  },
};
