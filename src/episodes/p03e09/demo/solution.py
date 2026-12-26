

@router.delete("/{paper_id}", status_code=204)
async def delete_paper(paper_id: int, user: UserDep, session: SessionDep):
    paper = await session.get(Paper, paper_id)
    if paper is None or paper.owner_id != user.id:
        raise HTTPException(404, "No such paper")
    await session.delete(paper)
    await session.commit()
