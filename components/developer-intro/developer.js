/** Window event that opens the popup — see openDeveloperIntro() */
export const OPEN_EVENT = "developer-intro:open";
export const openDeveloperIntro = () => window.dispatchEvent(new Event(OPEN_EVENT));

/** Edit your details here: the popup, header and footer all read from this file */
export const DEVELOPER = {
  name: "Amit Prajapati",
  photo: "/amit-prajapati.png",
  linkedin: "https://www.linkedin.com/in/itsamitprajapati/",
  website: "https://amitprajapati.co.in/",
  email: "amitprj737@gmail.com",
  phone: "9307961978",
  phoneLabel: "+91 93079 61978",
  whatsapp: "919307961978",
};
