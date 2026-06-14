import { motion } from "framer-motion"



function UsersList({ users }) {

  return (

    <div className="p-4 flex-1 overflow-auto">

      {/* Heading */}
      <h2 className="text-white font-semibold mb-4">
        Online Users
      </h2>



      {/* Users */}
      <div className="flex flex-col gap-3">

        {users.map((user, index) => (

          <motion.div

            key={index}

            initial={{
              opacity: 0,
              x: -20,
            }}

            animate={{
              opacity: 1,
              x: 0,
            }}

            transition={{
              duration: 0.3,
            }}

            className="bg-zinc-900 border border-zinc-800 p-3 rounded-xl flex items-center gap-3"
          >

            {/* Avatar */}
            <div

              className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"

              style={{
                background: user.color,
              }}
            >
              {user.username[0].toUpperCase()}
            </div>



            {/* User Info */}
            <div>

              <p className="text-white font-medium">
                {user.username}
              </p>

              <p className="text-green-400 text-sm">
                Online
              </p>

            </div>

          </motion.div>

        ))}

      </div>

    </div>
  )
}

export default UsersList