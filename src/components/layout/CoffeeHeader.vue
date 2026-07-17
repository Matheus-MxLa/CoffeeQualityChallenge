<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="mainHeader">
    <div class="headerContainer">

      <div class="logoArea">
        <img src="/src/components/icons/coffee-breaks.png" alt="Coffee Logo" class="logoImage" />
        <h1 class="logoTitle">Coffee Quality Challenge</h1>
      </div>

      <nav class="navMenu">
        <ul>
          <li><RouterLink to="/" class="navLink">Home</RouterLink></li>
          <li><RouterLink to="/avaliacoes" class="navLink">Avaliações</RouterLink></li>
          <li><RouterLink to="/ranking" class="navLink">Ranking</RouterLink></li>
        </ul>
      </nav>

    </div>
  </header>
</template>

<style scoped>

.mainHeader {
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  font-family: 'Inter', sans-serif;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
}

.headerContainer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 24px;
  box-sizing: border-box;
}

.logoArea {
  display: flex;
  align-items: center;
  gap: 16px;
}

.logoImage {
  height: 45px;
  width: auto;
  display: block;
}

.logoTitle {
  font-size: 18px;
  font-weight: 700;
  color: #8c6239;
  letter-spacing: 0.5px;
  margin: 0;
  line-height: 1;
}

.navMenu ul {
  display: flex;
  align-items: center;
  gap: 28px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.navLink {
  color: #5c4d4a;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
  display: inline-block;
  padding: 4px 0;
}

.navLink:hover {
  color: #331e07;
  transform: translateY(-1px);
}

.router-link-active {
  color: #331e07;
  border-bottom: 2px solid #8c6239;
}

/* === RESET === */
/* http://meyerweb.com/eric/tools/css/reset/
   v2.0 | 20110126
   License: none (public domain)
*/

html,
body,
div,
span,
applet,
object,
iframe,
h1,
h2,
h3,
h4,
h5,
h6,
p,
blockquote,
pre,
a,
abbr,
acronym,
address,
big,
cite,
code,
del,
dfn,
em,
img,
ins,
kbd,
q,
s,
samp,
small,
strike,
strong,
sub,
sup,
tt,
var,
b,
u,
i,
center,
dl,
dt,
dd,
ol,
ul,
li,
fieldset,
form,
label,
legend,
table,
caption,
tbody,
tfoot,
thead,
tr,
th,
td,
article,
aside,
canvas,
details,
embed,
figure,
figcaption,
footer,
header,
hgroup,
menu,
nav,
output,
ruby,
section,
summary,
time,
mark,
audio,
video {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 100%;
  font: inherit;
  vertical-align: baseline;
  text-decoration: none;
}
/* HTML5 display-role reset for older browsers */
article,
aside,
details,
figcaption,
figure,
footer,
header,
hgroup,
menu,
nav,
section {
  display: block;
}
body {
  line-height: 1;
}
ol,
ul {
  list-style: none;
}
blockquote,
q {
  quotes: none;
}
blockquote:before,
blockquote:after,
q:before,
q:after {
  content: '';
  content: none;
}
table {
  border-collapse: collapse;
  border-spacing: 0;
}
/* === RESET === */

header {
  background-color: white;
}

.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1px 2vw;
}

nav ul li > a,
.login ul li > a {
  display: inline-block;
  color: #000000;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

nav ul li > a:hover,
.login ul li > a:hover {
  transform: translateY(-2px);
  opacity: 0.9;
}

nav ul {
  display: flex;
  align-items: center;
  gap: 2.5vw;
  list-style: none;
  margin: 0;
  padding: 0;
}

nav ul li {
  font-size: 16px;
  font-weight: 500;
}

.login ul {
  display: flex;
  align-items: center;
  gap: 24px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.login ul li {
  font-size: 16px;
  font-weight: 500;
}

.navBorder,
.loginBorder {
  background-color: #e4c97d;
  padding: 5px 1vw;
  border-radius: 10px;
  display: inline-block;
  transition: all 0.2s ease-in-out;
}

.navBorder:hover,
.loginBorder:hover {
  cursor: pointer;
  background-color: #e4c369;
  transform: scale(1.05);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

a {
  text-decoration: none;
  color: #000;
  font-size: 1.1rem;
  font-weight: 400;
}

a:hover {
  transition: font-weight 0.1s;
  cursor: pointer;
}

</style>
