
  export async function getStudents() {
      try {
        let stData = await fetch("https://dummyjson.com/users");
        if (!stData.ok) {
          throw new Error("something went wrong");
        }
        let data = await stData.json();
        return data.users;
      } catch (error) {
        throw error
      } finally {
      }
    }

    getStudents();