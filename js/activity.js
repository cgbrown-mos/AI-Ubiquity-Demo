var serverPath = window.location.pathname;
var systemData = {
   browserUserAgent: navigator.userAgent,
   browserCodeName: navigator.appCodeName,
   browserName: navigator.appName,
   browserVersion: navigator.appVersion,
   browserPlatform: navigator.platform,
   browserLanguage: navigator.language,
   systemMemory: navigator.deviceMemory,
   systemProcessors: navigator.hardwareConcurrency,
   screenSize: screen.width + "x" + screen.height,
   availableSize: screen.availWidth + "x" + screen.availHeight
}
var activityData = {
   isActivityStarted: false,
   isActivityCompleted: false,
   isLanguageToggleFound: false,
   language: "english",
   isAllObjectsFound: false,
   objectsFoundCount: 0,
   isAllVideosStarted: false,
   videosStartedCount: 0,
   isAllVideosCompleted: false,
   videosCompletedCount: 0,
   elapsedTime: 0.0,
   completedTime: 0.0,
   exitTime: 0.0
};
var objectData = [];
for (var i = 0; i < 10; i++) {
   objectData.push({
      index: i + 1,
      isFound: false,
      isFoundAgain: false,
      isVideoAStarted: false,
      isVideoACompleted: false,
      isVideoBStarted: false,
      isVideoBCompleted:false
   });
}
var dateTime = Date.now() + Math.random();
var pageTime = performance.now() + Math.random();
var randomNumber = (2^64) * Math.random();
var userId = dateTime.toString(36) + "_" + pageTime.toString(36) + "_" + randomNumber.toString(36);
var analyticsCount = 0;

activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
updateUserAnalytics();
// updateAggregateAnalytics("aggregate/total-users/");

function updateAggregateAnalytics(folderPath) {
   var data = new FormData();
   data.append("path", folderPath);
   data.append("uid", userId + "_" + (analyticsCount++).toString());

   var xhr = new XMLHttpRequest();
   xhr.open('post', 'analytics/aggregate-analytics.php', true);
   xhr.send(data);
}
function updateUserAnalytics() {
   var analyticaData = {activityData, objectData, systemData};
   var analytics = JSON.stringify(analyticaData, null, 4);
   var data = new FormData();
   data.append("uid", userId);
   data.append("analytics", analytics);

   var xhr = new XMLHttpRequest();
   xhr.open('post', 'analytics/user-analytics.php', true);
   xhr.send(data);
}

window.addEventListener("beforeunload", function(event) {
   // updateAggregateAnalytics("aggregate/activity-exited/");
   activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
   activityData.exitTime = activityData.elapsedTime;
   updateUserAnalytics();
});

var language = "english";
var languageOptions = document.getElementsByClassName("language-option");
var selectedObject = null;
var selectedIndex = null;

for (i = 0; i < languageOptions.length; i++) {
	languageOptions[i].addEventListener("change", function() {
      language = this.id;
      if (!this.checked) {
         return;
      }
      // console.log("language selected");      
      if (language == "english") {
         window.history.pushState("English", "AI is All Around Us", serverPath);
      } else if (language == "spanish") {
         window.history.pushState("Espa&#241ol", "La IA está a Nuestro Alrededor", serverPath + "?lang=es");
      }
      updateLanguage();

      if (!activityData.isLanguageToggleFound) {
         activityData.isLanguageToggleFound = true;
         activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
         updateUserAnalytics();
         // updateAggregateAnalytics("aggregate/language-toggle-found/");
      }
   });
}

var activityPrompt = document.getElementById("activity-prompt");
var dormRoom = document.getElementById("dorm-room");

var popups = document.getElementsByClassName("popup");
var objects = document.getElementsByClassName("object");
var videoPlayers = document.getElementsByTagName("video");
var videoButtons = document.getElementsByClassName("video-button");
var closeButtons = document.getElementsByClassName("close");

var multilingualElements = [];
multilingualElements.push(document.getElementById("page-title"));
multilingualElements.push(document.getElementById("intro-title"));
multilingualElements.push(document.getElementById("intro-description"));
multilingualElements.push(document.getElementById("intro-prompt"));
multilingualElements.push(document.getElementById("start-button"));
multilingualElements.push(document.getElementById("activity-prompt"));
for (var i = 1; i <= 10; i++) { 
   multilingualElements.push(document.getElementById("ai-" + i.toString() + "-title"));
   multilingualElements.push(document.getElementById("ai-" + i.toString() + "-description"));
   multilingualElements.push(document.getElementById("ai-" + i.toString() + "-question"));
   multilingualElements.push(document.getElementById("ai-" + i.toString() + "-opinion-a"));
   multilingualElements.push(document.getElementById("ai-" + i.toString() + "-opinion-b"));
}

var ariaLabelIdElements = [];
var toolTipIdElements = [];
ariaLabelIdElements.push(document.getElementById("homepage-link"));
ariaLabelIdElements.push(document.getElementById("english"));
ariaLabelIdElements.push(document.getElementById("spanish"));
toolTipIdElements.push(document.getElementById("homepage-link"));
toolTipIdElements.push(document.getElementById("english"));
toolTipIdElements.push(document.getElementById("spanish"));
for (var i = 1; i <= 10; i++) { 
   ariaLabelIdElements.push(document.getElementById("ai-" + i.toString()));
   toolTipIdElements.push(document.getElementById("ai-" + i.toString()));
}

var ariaLabelClassElements = [];
var toolTipClassElements = [];
for (var i = 0; i < videoButtons.length; i++) { 
   ariaLabelClassElements.push(videoButtons[i]);
   toolTipClassElements.push(videoButtons[i]);
}
for (var i = 0; i < closeButtons.length; i++) { 
   ariaLabelClassElements.push(closeButtons[i]);
   toolTipClassElements.push(closeButtons[i]);
}

var altTextElements = [];
altTextElements.push(document.getElementById("dorm-room"));
for (var i = 1; i <= 10; i++) { 
   altTextElements.push(document.getElementById("ai-" + i.toString() + "-image"));
}


for (var i = 0; i < videoButtons.length; i++) {
   (function(i) {
      videoButtons[i].addEventListener("click", function() {
         var isPaused = videoPlayers[i].paused;

         for (var j = 0; j < videoButtons.length; j++) {
            videoButtons[j].style.opacity = "1.0";
         }
         for (var j = 0; j < videoPlayers.length; j++) {
            videoPlayers[j].pause();
         }

         if (isPaused) {
            this.style.opacity = "0.0";
            videoPlayers[i].play();
         }
         else {
            videoButtons[i].style.opacity = "1.0";
            videoPlayers[i].pause();
         }

         // Analytics
         var isVideoA = videoPlayers[i].id.includes("-a-");
         var isVideoB = videoPlayers[i].id.includes("-b-");
         if (isVideoA) {
            if (!objectData[selectedIndex].isVideoAStarted) {
               activityData.videosStartedCount++;
               objectData[selectedIndex].isVideoAStarted = true;
               activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
               updateUserAnalytics();
               // updateAggregateAnalytics("aggregate/" + selectedObject + "/video-A-started/");
            }
         }
         else if (isVideoB) {
            if (!objectData[selectedIndex].isVideoBStarted) {
               activityData.videosStartedCount++;
               objectData[selectedIndex].isVideoBStarted = true;
               activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
               updateUserAnalytics();
               // updateAggregateAnalytics("aggregate/" + selectedObject + "/video-B-started/");
            }
         }

         if ((activityData.videosStartedCount == 20) && (!activityData.isAllVideosStarted)) {
            activityData.isAllVideosStarted = true;
            activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
            updateUserAnalytics();
            // updateAggregateAnalytics("aggregate/all-videos-started/");
         }
      });
   }(i));
}
for (var i = 0; i < videoPlayers.length; i++) {
   (function(i) {
       videoPlayers[i].addEventListener("ended", function() {
         this.currentTime = 0;
         videoButtons[i].style.opacity = "1.0";

         // Analytics
         var isVideoA = videoPlayers[i].id.includes("-a-");
         var isVideoB = videoPlayers[i].id.includes("-b-");
         if (isVideoA) {
            if (!objectData[selectedIndex].isVideoACompleted) {
               activityData.videosCompletedCount++;
               objectData[selectedIndex].isVideoACompleted = true;
               activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
               updateUserAnalytics();
               // updateAggregateAnalytics("aggregate/" + selectedObject + "/video-A-completed/");
            }
         }
         else if (isVideoB) {
            if (!objectData[selectedIndex].isVideoBCompleted) {
               activityData.videosCompletedCount++;
               objectData[selectedIndex].isVideoBCompleted = true;
               activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
               updateUserAnalytics();
               // updateAggregateAnalytics("aggregate/" + selectedObject + "/video-B-completed/");
            }
         }

         if ((activityData.videosCompletedCount == 20) && (!activityData.isAllVideosCompleted)) {
            activityData.isAllVideosCompleted = true;
            activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
            updateUserAnalytics();
            // updateAggregateAnalytics("aggregate/all-videos-completed/");
   
            if (activityData.isAllVideosCompleted && activityData.isAllObjectsFound && !activityData.isActivityCompleted) {
               activityData.isActivityCompleted = true;
               activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
               activityData.completedTime = activityData.elapsedTime;
               updateUserAnalytics();
               // updateAggregateAnalytics("aggregate/activity-completed/");
            }
         }
      });
   }(i));
}

document.addEventListener('DOMContentLoaded', function() {
   // console.log("Initialize language")
   // If URL contains a query string specifying Spanish language, set language to Spanish
   // Otherwise default to English
   var query = window.location.search.substring(1);
   // console.log(query);
   if (query.includes("lang=es")) {
      language = "spanish";
   } else if (navigator.language.includes("es")) {
      language = "spanish";
   }
   else {
      language = "english";
   }
   updateLanguage();
});

function updateLanguage() {
   // console.log("Loading activity in " + language);
   // Toggle UI		
   if (language == "english") {
      languageOptions["english"].checked = true;
   } else if (language == "spanish") {
      languageOptions["spanish"].checked = true;
   }
   multilingualElements.forEach(element => {
      element.innerHTML = multilingualText[element.id][language];
   });
   ariaLabelIdElements.forEach(element => {
      element.setAttribute("aria-label", screenReaderText[element.id][language]);
   });
   ariaLabelClassElements.forEach(element => {
      element.setAttribute("aria-label", screenReaderText[element.className][language]);
   });
   altTextElements.forEach(element => {
      element.alt = screenReaderText[element.id][language];
   });
   toolTipIdElements.forEach(element => {
      element.title = toolTipText[element.id][language];
   });
   toolTipClassElements.forEach(element => {
      element.title = toolTipText[element.className][language];
   });
   for (var i = 0; i < videoPlayers.length; i++) {
      var videoName = videoPlayers[i].id.slice(0, -6);
      var videoPath = "videos/" + language + "/" + videoName + ".mp4";
      var captionPath = "videos/" + language + "/" + videoName + ".vtt";
      videoPlayers[i].innerHTML = "<source src=\"" + videoPath + "\" type=\"video/mp4\"> \n" +
      "<track label=\"English\" kind=\"captions\" srclang=\"en\" src=\"" + captionPath + "\" default>";
      videoPlayers[i].load();
      videoButtons[i].style.opacity = "1.0";
   }

   if (language == "spanish") {
      document.documentElement.lang = "es";
   }
   else {
      document.documentElement.lang = "en";
   }

   activityData.language = language;
   activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
   updateUserAnalytics();
}

function selectObject(object) {
   selectedObject = object.id;
   selectedIndex = parseInt(object.id.substring(3)) - 1;

   if (!objectData[selectedIndex].isFound) {
      objectData[selectedIndex].isFound = true;
      activityData.objectsFoundCount++;
      if ((activityData.objectsFoundCount == 10) && (!activityData.isAllObjectsFound)) {
         activityData.isAllObjectsFound = true;
         activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
         updateUserAnalytics();
         // updateAggregateAnalytics("aggregate/all-objects-found/");

         if (activityData.isAllVideosCompleted && activityData.isAllObjectsFound && !activityData.isActivityCompleted) {
            activityData.isActivityCompleted = true;
            activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
            activityData.completedTime = activityData.elapsedTime;
            updateUserAnalytics();
            // updateAggregateAnalytics("aggregate/activity-completed/");
         }
      }

      activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
      updateUserAnalytics();
      // updateAggregateAnalytics("aggregate/" + selectedObject + "/object-found/");
   }
   else if (!objectData[selectedIndex].isFoundAgain) {
      objectData[selectedIndex].isFoundAgain = true;
      activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
      updateUserAnalytics();
      // updateAggregateAnalytics("aggregate/" + selectedObject + "/object-found-again/");
   }

   // Close all popups that might be open:
   // A new popup can't be opened while another is open via the GUI,
   // but it can happen with keyboard/screen reader navigation
   for (var i = 0; i < popups.length; i++) {
      popups[i].style.visibility = "hidden";
   }

   var popup = document.getElementById(object.id + "-popup");
   popup.style.visibility = "visible";

   var overlay = document.getElementById("overlay");
   overlay.style.visibility = "visible";

   for (var i = 0; i < objects.length; i++) {
      objects[i].style.visibility = "hidden";
   }

   activityPrompt.setAttribute("aria-hidden", "true");
   dormRoom.setAttribute("aria-hidden", "true");
}

function closePopup(closeButton) {
   // Close all popups that might be open:
   // A new popup can't be opened while another is open via the GUI,
   // but it can happen with keyboard/screen reader navigation
   for (var i = 0; i < popups.length; i++) {
      popups[i].style.visibility = "hidden";
   }

   var overlay = document.getElementById("overlay");
   overlay.style.visibility = "hidden";

   for (var i = 0; i < objects.length; i++) {
      objects[i].style.visibility = "visible";
   }

   for (var j = 0; j < videoButtons.length; j++) {
      videoButtons[j].style.display = "block";
   }
   for (var j = 0; j < videoPlayers.length; j++) {
      videoPlayers[j].pause();
   }

   activityPrompt.setAttribute("aria-hidden", "false");
   dormRoom.setAttribute("aria-hidden", "false");
 }

 function startActivity(startButton) {
   var intro = startButton.parentNode;
   intro.style.visibility = "hidden";

   for (var i = 0; i < objects.length; i++) {
      objects[i].style.visibility = "visible";
   }

   activityPrompt.setAttribute("aria-hidden", "false");
   dormRoom.setAttribute("aria-hidden", "false");

   if (!activityData.isActivityStarted) {
      activityData.isActivityStarted = true;
      activityData.elapsedTime = (performance.now() / 60000.0).toFixed(2);
      updateUserAnalytics();
      // updateAggregateAnalytics("aggregate/activity-started/");
   }
 }