import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import { getUserOrders, getUserAddresses } from "@/lib/actions";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";

export default async function DashboardPage() {
  const { isAuthenticated, getUser } = getKindeServerSession();
  const isAuth = await isAuthenticated();
  
  if (!isAuth) {
    redirect("/api/auth/login");
  }

  const user = await getUser();
  if (!user || !user.id) {
    redirect("/api/auth/login");
  }

  const userOrders = await getUserOrders(user.id);
  const userAddresses = await getUserAddresses(user.id);

  return (
    <main className="min-h-screen bg-[#fafafa] pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-gray-200 pb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-gray-900 mb-2">Welcome back, {user.given_name || "User"}</h1>
            <p className="text-gray-500 font-mono tracking-tight">{user.email}</p>
          </div>
          <LogoutLink className="mt-4 md:mt-0 px-8 py-3 bg-white hover:bg-gray-50 border border-gray-200 shadow-sm text-gray-900 rounded-full text-sm font-medium transition-all duration-300">
            Sign out securely
          </LogoutLink>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Past Orders */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-medium text-gray-900 mb-6 tracking-wide">Order History</h2>
            {userOrders.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
                <p className="text-gray-500 tracking-wide">You haven't placed any orders yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {userOrders.map(order => (
                  <div key={order.id} className="bg-white hover:shadow-md transition-shadow duration-300 rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                      <p className="font-mono text-sm text-gray-400 mb-1 tracking-widest uppercase">Order #{order.id.slice(0, 8)}</p>
                      <p className="font-medium text-gray-900 tracking-tight">{String(order.createdAt).split('T')[0]}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <span className="px-4 py-1.5 bg-[#D94826]/10 text-[#D94826] rounded-full text-[10px] font-bold uppercase tracking-widest">{order.status}</span>
                      <p className="font-mono font-medium text-xl text-gray-900">${order.totalAmount}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Addresses */}
          <div>
            <h2 className="text-2xl font-medium text-gray-900 mb-6 tracking-wide">Saved Profiles</h2>
            {userAddresses.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm">
                <p className="text-gray-500 text-sm tracking-wide">No saved addresses.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {userAddresses.map(address => (
                  <div key={address.id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <p className="font-medium text-gray-900 mb-3 tracking-wide">Shipping Context</p>
                    <p className="text-gray-600 text-sm">{address.street}</p>
                    <p className="text-gray-600 text-sm tracking-tight">{address.city}, {address.state} {address.postalCode}</p>
                    <p className="text-gray-600 text-sm mt-3 uppercase tracking-widest text-[10px] font-bold">{address.country}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
