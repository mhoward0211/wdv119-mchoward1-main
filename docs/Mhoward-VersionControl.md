# Instructions

Update this document where indicated [look for the brackets!]. Replace text inside the brackets with your own information. For example: Course Name should be the name of this course, and not the generic words "Course Name".

<br>

## [ WDV119-O Project and Portfolio 1 ]

- **[Michael Howard]**
- **[September 5, 2023]**

This paper addresses some of the topic matter covered in research and activity this week. Be sure to include reference links below to the research and information you used to complete this assignment.

## Topic: Terminal

Professional developers use Terminal daily. It's essential to understand some fundamental commands to use the application.

Update the information below to demonstrate your knowledge on this topic.

**1. Using Terminal, there are essential commands to know.**

List the correct Terminal commands to do the actions listed below. Replace **CMD** with the correct command sequence. You can keep or enhance the brief description.

**The last bullet provides an example**.

- [ Cmd + K ]: Clear the Screen
- [ pwd ]: Print the "Working Directory"
- [ ls ]: List files and folders
- [ ls -a ]: List files and folders, including invisible files
- [ ls -lh ]: List all files and folders, in human readable form
- [ cd [folder] ]: Change directory
- [ cd / ]: Change directory, go to root directory
- [ cd ~ ]: Change directory and go to user home directory
- [ cd ../ ]: Change directory, go up one folder level
- [ cd ../../ ]: Change directory, go up two folder levels
- [ cd desktop ]: Change directory to my desktop!

**2. Using Terminal...**

**Folder Drop:** Try typing "cd" followed by a space, and then drag a folder into terminal and press return. Test this out and describe your results below.

[ The terminal changed the directory to the file I dropped into it after the cd command. ]

## Topic: Version Control & Git

Version control, also known as revision control, records changes to a file or set of files over time so that you can recall specific versions later. In this class, we are learning Git. Update the information below where indicated.

**1. There are three types of version control.**

[_Localized Version Control System:_ LVCS is a local database stored on your local device.
_Centralized Version Control Systems:_ CVCS is located on a central server for where all versions live that allow multiple users to access it.
_Distributed Version Control Systems:_ DVCS allows multiple clients to duplicate the versions on a server locally so that each client has a full backup of the versions.]

**2. Using Terminal, there are also essential Git commands to know.**

List the correct Git commands to do the actions listed below in Terminal. Replace CMD with the correct command and keep or enhance the brief description.

- [ git clone [url] ]: Clone a repository
- [ git config --global user.name “[firstname lastname]” ]: Set-up a global user name
- [ git config --global user.email “[valid-email]” ]: Set-up a global email address (to match my GitHub account email)
- [ git status ]: Shows the current state of your directory and staging area
- [ git add . ]: Add modified files to the next commit
- [ git commit -m “[descriptive message] ]: Make a commit with a new message
- [ git log ]: Show my commit history
- [ git help ]: Show Git's help screen

**3. Connecting to GitHub using Terminal.**
HTTPS is the the correct way to connect to GitHub in this course. Describe how you connect to GitHub from Terminal using this protocol. What steps do you take?

[ On the repository [<code>] page, click the green code drop down. It will then give you the option to clone. Make sure you have HTTPS selected and hit the copy button.
Then you go to your terminal and move to the folder you'd like to clone into. Type in "git clone [copied URL]". Press enter, then your terminal will clone the repository. ]

**4. Using .gitignore and Why it's Important**  
Most repositories contain a .gitignore file.

- What is the purpose of this file?
  <br>
  [To track which files git should ignore.]

- What is the "**.DS_Store**" file and why would you want to ignore it?
  <br>
  [It is a file on MacOS that gets created everytime you use finder. You should ignore it because it can upload unwanted information to your site, possibly leaving your vulnerable to attacks.]

- What other file or folder would you want to add to a .gitignore file and why?
  <br>
  [Some files you might want to include are:
  _Operating System Files_: These are system specific files such as .DS_Store
  _Configuration Files_: These come from IDE's and again are specific to your personal settings
  _Files that contain sensitive date_: Any type of files with passwords, security keys, etc.
  _Runtime Logs_: These contain logs of your OS usage and errors
  
  All of these can lead to an increased security risk to your's or your user's information or they are just unneccessary files.]

<br>

# Reference Links

Replace the example references below with your own links and recommended resources. It is acceptable to provide multiple links for a single topic and to use material provided to you in this class. You are encouraged to link to your own independent research as well.

[ Research Summary: What resource(s) did you find most helpful this past week and why? ]

**Terminal Commands**  
[GitHub](https://github.com/0nn0/terminal-mac-cheatsheet#english-version)

**Three Types of Version Control**  
[Serengeti Tech](https://serengetitech.com/tech/introduction-to-git-and-types-of-version-control-systems/)

**Git Commands**  
[GitHub](https://education.github.com/git-cheat-sheet-education.pdf)

**Connecting to GitHub using Terminal**  
[Happy Git with R](https://happygitwithr.com/push-pull-github.html)

**Using .gitignore and Why it's Important**  
[git-scm](https://git-scm.com/docs/gitignore)
[Build This](https://buildthis.com/ds_store-files-and-why-you-should-know-about-them/)
[Free Code Camp](https://www.freecodecamp.org/news/gitignore-file-how-to-ignore-files-and-folders-in-git/#contents)
