The idea was to have create a simple dashboard that can display most relevant details in a single screen.
I divided the screen into grid with the simplest functionality that can be enchaned later.
Step 1:
For the first step, the user has to choose a repository - So I displayed a list of all the available repos (using mock data). Also added a search functionality where the user can search based on the repo name. This can be further modified to search by last commit, health or risk level. 
Step 2: Once the user makes a repository selection, then this overview panel is updated with relevant information like who is the owner, what is the code coverage, how is the health of the repo, etc.. 
Step 3: The intent here is to provide user with selectable buttons that allow them to run different rasks like creating a PR, or checking update dependencies, run tests, etc. Clicking this button would trigger a task that can be seen in the agent execution panel
Step 4: Here, the user is able to see what is repo they have chosen, what task they have chosen and logs can be seen. There is also a retry button that can be used to re-run the task. 


Future Improvements: -
1. Look and feel to be updated - Cleaner code, if I was using Material UI, I would use throughout and imporve theming, colors and icon for a better user experience.
2. I did not have the time to add mockStreaming, or showing more log details but that would have been my next step. 
3.Add permission so that not every user is allowed to run every task. 
4. add more data around error rates and deployment failures. 
5. If a refactor oppuritunity is present (for example, too many outdated dependencies. ), identify the owner and intimate them. 



Alternate Implementation:- 
Another way to tackle the dashboard would to use the tab approach, instead of having all this information one page, each component can be a tab so the user is able to switch between the tabs and make necessary changes. 
 
