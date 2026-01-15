<cfcomponent output="false" rest="true" restpath="Employee">

    <cfscript>
        employees = [
            {ID=1, FirstName="John", LastName="Doe", Role="Developer"},
            {ID=2, FirstName="Jane", LastName="Smith", Role="Designer"},
            {ID=3, FirstName="Mike", LastName="Brown", Role="Manager"},
            {ID=4, FirstName="Sara", LastName="Lee", Role="Tester"},
            {ID=5, FirstName="Tom", LastName="Wilson", Role="Support"}
        ];
    </cfscript>

    <cffunction name="getEmployees" access="remote" returntype="array" httpmethod="GET" output="false">
        <cfreturn employees>
    </cffunction>

</cfcomponent>
